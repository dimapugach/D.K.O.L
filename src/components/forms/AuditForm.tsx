"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { auditSchema, type AuditValues } from "@/lib/lead-schema";
import { track } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/button-styles";
import { Field, inputClass } from "./Field";
import { ProvinceOptions, selectClass } from "./ContactForm";
import { submitLead } from "./submit-lead";

/** English-only form for the free website review page. */
const L = {
  url: "Website address",
  urlPh: "example.ca",
  name: "Name",
  email: "Email",
  phone: "Phone",
  province: "Province or territory",
  provincePh: "Choose (optional)",
  outside: "Outside Canada",
  business: "Type of business",
  businessPh: "e.g. plumbing company, dental clinic",
  concern: "What worries you most?",
  concernPh: "Choose one",
  concerns: { speed: "It loads slowly", leads: "It brings few enquiries", seo: "It is hard to find on Google", design: "It looks outdated", mobile: "It is hard to use on phones", other: "Something else" },
  details: "Anything else we should know?",
  optional: "optional",
  required: "required",
  optIn: "Send me occasional news and offers from D.K.O.L. You can unsubscribe at any time.",
  consent: "By sending this form you agree to the processing of your data in accordance with our",
  privacy: "Privacy Policy",
  submit: "Request my free review",
  sending: "Sending…",
  successTitle: "Thank you! Your request has been sent.",
  successText: "We will look at your website and reply by email.",
  another: "Send another request",
} as const;

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; code: string };

export function AuditForm() {
  const te = useTranslations("errors");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt] = useState(() => Date.now());
  const statusRef = useRef<HTMLDivElement>(null);
  const formId = "free_audit";
  const id = (k: string) => `af-${k}`;

  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm<AuditValues>({
    resolver: zodResolver(auditSchema),
    mode: "onTouched",
    defaultValues: { url: "", name: "", email: "", phone: "", province: "", businessType: "", details: "", marketingOptIn: false },
  });

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  const err = (k: keyof AuditValues) => (errors[k]?.message ? te(errors[k]!.message as string) : undefined);
  const aria = (k: keyof AuditValues) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `${id(k)}-error` : undefined });

  const send = async (values: AuditValues, website: string) => {
    setStatus({ kind: "idle" });
    const res = await submitLead({ source: "audit", data: values, website, startedAt, locale: "en", formId });
    if (res.ok) {
      track("generate_lead", { form_id: formId, service_type: "audit", selected_province: values.province || undefined, transaction_id: res.leadId });
      setStatus({ kind: "success" });
      reset();
      return;
    }
    track("form_error", { form_id: formId, error_code: res.error });
    if (res.fields) for (const [k, msg] of Object.entries(res.fields)) setError(k as keyof AuditValues, { message: msg });
    setStatus({ kind: "error", code: res.error });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const website = (e.currentTarget.elements.namedItem("dkol_hp_field") as HTMLInputElement | null)?.value ?? "";
    return handleSubmit((v) => send(v, website), () => track("form_error", { form_id: formId, error_code: "validation" }))(e);
  };

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[24rem] flex-col items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.06] p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="h-14 w-14 text-emerald-400" />
        <h3 className="mt-5 text-2xl font-bold text-white">{L.successTitle}</h3>
        <p className="mt-2 max-w-sm text-muted">{L.successText}</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClass("ghost", "md", "mt-8")}>{L.another}</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate data-form-id={formId} className="grid gap-5 sm:grid-cols-2" aria-describedby={id("note")}>
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
                  Leave this field empty
                  <input type="text" name="dkol_hp_field" tabIndex={-1} autoComplete="new-password" data-1p-ignore data-lpignore="true" data-form-type="other" defaultValue="" />
        </label>
      </div>
      <Field id={id("url")} label={L.url} required requiredLabel={L.required} error={err("url")} className="sm:col-span-2">
        <input id={id("url")} type="text" inputMode="url" autoComplete="url" dir="ltr" placeholder={L.urlPh} className={inputClass(false, !!errors.url)} {...aria("url")} {...register("url")} />
      </Field>
      <Field id={id("name")} label={L.name} required requiredLabel={L.required} error={err("name")}>
        <input id={id("name")} type="text" autoComplete="name" className={inputClass(false, !!errors.name)} {...aria("name")} {...register("name")} />
      </Field>
      <Field id={id("email")} label={L.email} required requiredLabel={L.required} error={err("email")}>
        <input id={id("email")} type="email" inputMode="email" autoComplete="email" dir="ltr" className={inputClass(false, !!errors.email)} {...aria("email")} {...register("email")} />
      </Field>
      <Field id={id("phone")} label={L.phone} optionalLabel={L.optional} error={err("phone")}>
        <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={inputClass(false, !!errors.phone)} {...aria("phone")} {...register("phone")} />
      </Field>
      <Field id={id("province")} label={L.province} optionalLabel={L.optional} error={err("province")}>
        <select id={id("province")} className={`${inputClass(false, !!errors.province)} ${selectClass}`} {...aria("province")} {...register("province")}>
          <option value="" className="bg-ink-800">{L.provincePh}</option>
          <ProvinceOptions locale="en" outsideLabel={L.outside} />
        </select>
      </Field>
      <Field id={id("businessType")} label={L.business} required requiredLabel={L.required} error={err("businessType")}>
        <input id={id("businessType")} type="text" placeholder={L.businessPh} className={inputClass(false, !!errors.businessType)} {...aria("businessType")} {...register("businessType")} />
      </Field>
      <Field id={id("concern")} label={L.concern} required requiredLabel={L.required} error={err("concern")}>
        <select id={id("concern")} defaultValue="" className={`${inputClass(false, !!errors.concern)} ${selectClass}`} {...aria("concern")} {...register("concern")}>
          <option value="" disabled className="bg-ink-800">{L.concernPh}</option>
          {Object.entries(L.concerns).map(([v, label]) => (
            <option key={v} value={v} className="bg-ink-800">{label}</option>
          ))}
        </select>
      </Field>
      <Field id={id("details")} label={L.details} optionalLabel={L.optional} error={err("details")} className="sm:col-span-2">
        <textarea id={id("details")} rows={4} className={`${inputClass(false, !!errors.details)} resize-y`} {...aria("details")} {...register("details")} />
      </Field>
      <label htmlFor={id("optin")} className="flex items-start gap-3 text-sm leading-relaxed text-white/75 sm:col-span-2">
        <input id={id("optin")} type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-brand-blue" {...register("marketingOptIn")} />
        <span>{L.optIn}</span>
      </label>
      {status.kind === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100 sm:col-span-2">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
          <div>
            <p>{te(status.code)}</p>
            {status.code !== "validation" && siteConfig.contact.email && (
              <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 inline-block font-semibold text-white underline underline-offset-4">{siteConfig.contact.email}</a>
            )}
          </div>
        </div>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={id("note")} className="text-xs leading-relaxed text-white/60">
          {L.consent} <Link href="/en/privacy" className="text-white/85 underline underline-offset-2 hover:text-white">{L.privacy}</Link>.
        </p>
        <button type="submit" disabled={isSubmitting} className={buttonClass("primary", "lg", "shrink-0")}>
          {isSubmitting ? <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> : <Send aria-hidden="true" className="h-5 w-5" />}
          {isSubmitting ? L.sending : L.submit}
        </button>
      </div>
    </form>
  );
}
