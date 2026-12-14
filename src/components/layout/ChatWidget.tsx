"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send, X } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { messageSchema, type MessageValues } from "@/lib/lead-schema";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { Field, inputClass } from "@/components/forms/Field";
import { submitLead } from "@/components/forms/submit-lead";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; code: string };

const FORM_ID = "chat";

/** Floating "send us a message" window. Success is shown only after the server confirms delivery. */
export function ChatWidget({ fabClass }: { fabClass: string }) {
  const t = useTranslations("chat");
  const te = useTranslations("errors");
  const locale = useLocale() as "en" | "fr" | "ru" | "he";
  const uid = useId();
  const id = (k: string) => `chat-${k}`;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt, setStartedAt] = useState(0);
  const fabRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  // On phones the window fills the visible area (above the keyboard when it is open) and stays
  // anchored to the top, so closing the keyboard never moves the Send button from under the finger.
  const [kb, setKb] = useState<{ top: number; height: number; keyboard: boolean } | null>(null);

  const { register, handleSubmit, setError, reset, setFocus, formState: { errors, isSubmitting } } = useForm<MessageValues>({
    resolver: zodResolver(messageSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const close = () => {
    setOpen(false);
    fabRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // Wait a frame so the panel is visible before moving focus. On touch screens focus the
    // panel itself so the on-screen keyboard does not cover the window straight away.
    const raf = requestAnimationFrame(() => {
      if (status.kind === "idle" && window.matchMedia("(pointer: fine)").matches) setFocus("name");
      else panelRef.current?.focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setFocus, status.kind]);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  useLayoutEffect(() => {
    const vv = window.visualViewport;
    if (!open || !vv) return;
    const update = () => {
      const phone = window.matchMedia("(max-width: 639px)").matches;
      const keyboard = phone && window.innerHeight - vv.height > 120;
      // Without the keyboard the window ends just above the chat button (its close button);
      // with the keyboard up it uses the whole visible area above it.
      const fabTop = fabRef.current?.getBoundingClientRect().top ?? window.innerHeight;
      const bottom = keyboard ? vv.offsetTop + vv.height - 8 : Math.min(vv.offsetTop + vv.height, fabTop) - 12;
      setKb(phone ? { top: vv.offsetTop + 8, height: Math.max(200, bottom - (vv.offsetTop + 8)), keyboard } : null);
      // Phone window open: the back-to-top button hides; the chat button stays as the close
      // button except while the keyboard is up (it would float in the middle of the screen).
      document.documentElement.toggleAttribute("data-kb-open", phone);
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      setKb(null);
      document.documentElement.removeAttribute("data-kb-open");
    };
  }, [open]);

  const err = (k: keyof MessageValues) => (errors[k]?.message ? te(errors[k]!.message as string) : undefined);
  const aria = (k: keyof MessageValues) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-error` : undefined,
  });

  const send = async (values: MessageValues) => {
    setStatus({ kind: "idle" });
    const res = await submitLead({
      source: "message",
      data: values,
      website: honeypot.current?.value ?? "",
      startedAt: startedAt || Date.now(),
      locale,
      formId: FORM_ID,
    });
    if (res.ok) {
      track("generate_lead", { form_id: FORM_ID, service_type: "message", transaction_id: res.leadId });
      setStatus({ kind: "success" });
      reset();
      return;
    }
    track("form_error", { form_id: FORM_ID, error_code: res.error });
    if (res.fields) for (const [k, msg] of Object.entries(res.fields)) setError(k as keyof MessageValues, { message: msg });
    setStatus({ kind: "error", code: res.error });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) =>
    handleSubmit(send, () => track("form_error", { form_id: FORM_ID, error_code: "validation" }))(e);

  const titleId = `${uid}-title`;

  return (
    <div className="relative">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        tabIndex={-1}
        inert={!open}
        style={kb ? { position: "fixed", top: kb.top, left: 8, right: 8, width: "auto", height: kb.height, maxHeight: "none", marginBottom: 0 } : undefined}
        className={cn(
          "pointer-events-auto absolute bottom-full end-0 mb-3 flex max-h-[calc(100dvh-10.5rem)] w-[min(22rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900 outline-none text-white shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(139,92,246,0.15)] duration-200 ease-out rtl:origin-bottom-left",
          // Visibility flips at once on open (so focus can move in) and only after the fade on close.
          open
            ? "visible translate-y-0 scale-100 opacity-100 transition-[opacity,transform]"
            : "invisible translate-y-3 scale-95 opacity-0 transition-[opacity,transform,visibility]",
        )}
      >
        <div className="flex items-center gap-3 bg-gradient-to-r from-brand-blue via-brand-violet-deep to-brand-violet px-5 py-4">
          <h2 id={titleId} className="text-base font-bold">{t("title")}</h2>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 pb-5 pt-4">
          {status.kind === "success" ? (
            <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-emerald-400" />
              <p className="mt-4 text-lg font-bold">{t("successTitle")}</p>
              <p className="mt-1 text-sm text-white/70">{t("successText")}</p>
              <button type="button" onClick={() => { setStatus({ kind: "idle" }); setStartedAt(Date.now()); }} className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">
                {t("another")}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate data-form-id={FORM_ID} className="grid gap-3.5">
              <p className="rounded-2xl rounded-ss-md border border-white/10 bg-white/[0.06] px-4 py-3 text-sm leading-relaxed text-white/85">{t("greeting")}</p>
              <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                <label>
                  Leave this field empty
                  <input ref={honeypot} type="text" name="dkol_hp_field" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-form-type="other" defaultValue="" />
                </label>
              </div>
              <Field id={id("name")} label={t("name")} required error={err("name")}>
                <input id={id("name")} type="text" autoComplete="name" className={cn(inputClass(false, !!errors.name), "py-2.5")} {...aria("name")} {...register("name")} />
              </Field>
              <Field id={id("email")} label={t("email")} required error={err("email")}>
                <input id={id("email")} type="email" inputMode="email" autoComplete="email" dir="ltr" className={cn(inputClass(false, !!errors.email), "py-2.5")} {...aria("email")} {...register("email")} />
              </Field>
              <Field id={id("phone")} label={t("phone")} optionalLabel={t("optional")} error={err("phone")}>
                <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={cn(inputClass(false, !!errors.phone), "py-2.5")} {...aria("phone")} {...register("phone")} />
              </Field>
              <Field id={id("message")} label={t("message")} required error={err("message")}>
                <textarea id={id("message")} rows={3} placeholder={t("messagePh")} className={cn(inputClass(false, !!errors.message), "resize-y py-2.5")} {...aria("message")} {...register("message")} />
              </Field>
              {status.kind === "error" && (
                <div ref={statusRef} tabIndex={-1} role="alert" className="flex items-start gap-2.5 rounded-2xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-100">
                  <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <div>
                    <p>{te(status.code)}</p>
                    {status.code !== "validation" && siteConfig.contact.email && (
                      <a href={`mailto:${siteConfig.contact.email}`} className="mt-1 inline-block font-semibold text-white underline underline-offset-4">{siteConfig.contact.email}</a>
                    )}
                  </div>
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-violet px-5 py-3 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(37,99,255,0.7)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98] disabled:opacity-70"
              >
                {isSubmitting ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Send aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />}
                {isSubmitting ? t("sending") : t("send")}
              </button>
              <p className="text-center text-xs text-white/55">
                {t("note")}{" "}
                <Link href={`/${locale}/privacy`} className="text-white/80 underline underline-offset-2 hover:text-white">{t("privacy")}</Link>
              </p>
            </form>
          )}
        </div>
      </div>

      <button
        ref={fabRef}
        type="button"
        onClick={() => {
          if (open) return close();
          if (!startedAt) setStartedAt(Date.now());
          setOpen(true);
        }}
        aria-expanded={open}
        aria-label={open ? t("close") : t("open")}
        title={open ? t("close") : t("title")}
        className={cn(fabClass, "relative z-10", kb?.keyboard && "invisible", "bg-gradient-to-br from-brand-blue via-brand-violet-deep to-brand-violet hover:brightness-110")}
      >
        {open ? <X aria-hidden="true" className="h-6 w-6" /> : <MessageCircle aria-hidden="true" className="h-6 w-6" />}
      </button>
    </div>
  );
}
