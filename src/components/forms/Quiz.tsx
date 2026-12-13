"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { whatsappLink } from "@/config/site";
import { quizContactSchema, type QuizAnswers, type QuizContactValues } from "@/lib/lead-schema";
import { buttonClass } from "@/components/ui/button-styles";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";
import { Field, inputClass } from "./Field";
import { submitLead } from "./submit-lead";

const TYPE = ["landing", "business", "ecommerce", "catalog", "redesign", "unsure"] as const;
const PAGES = ["1", "2-5", "6-10", "10+", "consult"] as const;
const FEATURES = ["multilang", "payments", "whatsapp", "booking", "catalog", "account", "seo", "admin"] as const;
const TIMELINE = ["asap", "month", "quarter", "flexible"] as const;
const TOTAL = 5;

type Draft = { type?: QuizAnswers["type"]; pages?: QuizAnswers["pages"]; features: QuizAnswers["features"]; timeline?: QuizAnswers["timeline"] };

export function Quiz() {
  const t = useTranslations("quiz");
  const te = useTranslations("errors");
  const tf = useTranslations("contact.form");
  const locale = useLocale() as "en" | "ru" | "he";
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<Draft>({ features: [] });
  const [stepError, setStepError] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | { error: string }>("idle");
  const [startedAt] = useState(() => Date.now());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuizContactValues>({ resolver: zodResolver(quizContactSchema), mode: "onTouched", defaultValues: { name: "", phone: "", email: "", comment: "" } });

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, status]);

  const contact = useWatch({ control });

  const canProceed = () => {
    if (step === 1) return !!draft.type;
    if (step === 2) return !!draft.pages;
    if (step === 4) return !!draft.timeline;
    return true;
  };
  const next = () => {
    if (!canProceed()) return setStepError(true);
    setStepError(false);
    setStep((s) => Math.min(TOTAL, s + 1));
  };
  const back = () => {
    setStepError(false);
    setStep((s) => Math.max(1, s - 1));
  };

  const summary: Array<[string, string]> = [
    [t("labels.type"), draft.type ? t(`q1.options.${draft.type}`) : t("labels.none")],
    [t("labels.pages"), draft.pages ? t(`q2.options.${draft.pages}`) : t("labels.none")],
    [t("labels.features"), draft.features.length ? draft.features.map((f) => t(`q3.options.${f}`)).join(", ") : t("labels.none")],
    [t("labels.timeline"), draft.timeline ? t(`q4.options.${draft.timeline}`) : t("labels.none")],
  ];

  const waMessage = [
    t("whatsappIntro"),
    ...summary.map(([k, v]) => `• ${k}: ${v}`),
    contact.name ? `• ${tf("name")}: ${contact.name}` : "",
    contact.comment ? `• ${contact.comment}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const send = async (values: QuizContactValues, website: string) => {
    if (!draft.type || !draft.pages || !draft.timeline) {
      setStep(!draft.type ? 1 : !draft.pages ? 2 : 4);
      return setStepError(true);
    }
    setStatus("idle");
    const res = await submitLead({
      source: "quiz",
      data: values,
      answers: { type: draft.type, pages: draft.pages, features: draft.features, timeline: draft.timeline },
      website,
      startedAt,
      locale,
    });
    if (res.ok) setStatus("success");
    else setStatus({ error: res.error });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    return handleSubmit((values) => send(values, website))(e);
  };

  const restart = () => {
    setDraft({ features: [] });
    reset();
    setStatus("idle");
    setStep(1);
  };

  const option = (name: string, value: string, label: string, checked: boolean, onChange: () => void, multi = false) => (
    <label
      key={value}
      className={cn(
        "relative flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 text-[0.95rem] font-semibold transition-[border-color,box-shadow,background-color] has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-blue",
        checked ? "border-brand-blue bg-brand-blue/[0.05] shadow-[0_10px_30px_-18px_rgba(37,99,255,0.7)]" : "border-slate-ink/12 hover:border-brand-blue/40",
      )}
    >
      <input type={multi ? "checkbox" : "radio"} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden="true" className={cn("grid h-5 w-5 shrink-0 place-items-center border-2 transition-colors", multi ? "rounded-md" : "rounded-full", checked ? "border-brand-blue bg-brand-blue text-white" : "border-slate-ink/25")}>
        {checked && <Check className="h-3 w-3" strokeWidth={3.5} />}
      </span>
      {label}
    </label>
  );

  const pct = status === "success" ? 100 : Math.round(((step - 1) / TOTAL) * 100 + 100 / TOTAL / 2);

  return (
    <div className="relative mx-auto max-w-3xl rounded-[2rem] border border-slate-ink/[0.07] bg-paper p-5 shadow-[0_30px_80px_-40px_rgba(11,16,32,0.35)] sm:p-10">
      {/* progress */}
      <div className="mb-8">
        <div className="mb-2.5 flex items-center justify-between text-sm font-semibold text-slate-soft">
          <span aria-live="polite">{t("progress", { current: Math.min(step, TOTAL), total: TOTAL })}</span>
          <span dir="ltr" aria-hidden="true">{pct}%</span>
        </div>
        <div role="progressbar" aria-label={t("eyebrow")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-2 overflow-hidden rounded-full bg-slate-ink/[0.07]">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-blue via-brand-violet-deep to-brand-cyan transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {status === "success" ? (
        <div role="status" className="py-8 text-center">
          <CheckCircle2 aria-hidden="true" className="mx-auto h-14 w-14 text-emerald-600" />
          <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-bold outline-none">
            {t("successTitle")}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-slate-soft">{t("successText")}</p>
          <button type="button" onClick={restart} className={buttonClass("outline-dark", "md", "mt-8")}>
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            {t("restart")}
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>

          <fieldset key={step} className="locale-fade">
            <legend className="contents">
              <h3 ref={headingRef} tabIndex={-1} className="mb-6 block text-2xl font-extrabold leading-tight outline-none sm:text-3xl">
                {t(`q${step}.title`)}
              </h3>
            </legend>

            {step === 1 && <div className="grid gap-3 sm:grid-cols-2">{TYPE.map((v) => option("q-type", v, t(`q1.options.${v}`), draft.type === v, () => (setDraft((d) => ({ ...d, type: v })), setStepError(false))))}</div>}
            {step === 2 && <div className="grid gap-3 sm:grid-cols-2">{PAGES.map((v) => option("q-pages", v, t(`q2.options.${v}`), draft.pages === v, () => (setDraft((d) => ({ ...d, pages: v })), setStepError(false))))}</div>}
            {step === 3 && (
              <>
                <p className="-mt-3 mb-5 text-sm text-slate-soft">{t("multiHint")}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {FEATURES.map((v) =>
                    option("q-features", v, t(`q3.options.${v}`), draft.features.includes(v), () =>
                      setDraft((d) => ({ ...d, features: d.features.includes(v) ? d.features.filter((x) => x !== v) : [...d.features, v] })),
                    true),
                  )}
                </div>
              </>
            )}
            {step === 4 && <div className="grid gap-3 sm:grid-cols-2">{TIMELINE.map((v) => option("q-timeline", v, t(`q4.options.${v}`), draft.timeline === v, () => (setDraft((d) => ({ ...d, timeline: v })), setStepError(false))))}</div>}
            {step === 5 && (
              <div className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field light id="qz-name" label={tf("name")} required requiredLabel={tf("required")} error={errors.name && te(errors.name.message!)}>
                    <input id="qz-name" autoComplete="name" placeholder={tf("namePlaceholder")} className={inputClass(true, !!errors.name)} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? "qz-name-error" : undefined} {...register("name")} />
                  </Field>
                  <Field light id="qz-phone" label={tf("phone")} required requiredLabel={tf("required")} error={errors.phone && te(errors.phone.message!)}>
                    <input id="qz-phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder={tf("phonePlaceholder")} className={`${inputClass(true, !!errors.phone)} rtl:text-right`} aria-invalid={!!errors.phone || undefined} aria-describedby={errors.phone ? "qz-phone-error" : undefined} {...register("phone")} />
                  </Field>
                </div>
                <Field light id="qz-email" label={tf("email")} optionalLabel={tf("optional")} error={errors.email && te(errors.email.message!)}>
                  <input id="qz-email" type="email" inputMode="email" dir="ltr" autoComplete="email" placeholder={tf("emailPlaceholder")} className={`${inputClass(true, !!errors.email)} rtl:text-right`} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? "qz-email-error" : undefined} {...register("email")} />
                </Field>
                <Field light id="qz-comment" label={t("q5.comment")} error={errors.comment && te(errors.comment.message!)}>
                  <textarea id="qz-comment" rows={3} className={`${inputClass(true, !!errors.comment)} resize-y`} {...register("comment")} />
                </Field>

                <div className="rounded-2xl border border-slate-ink/[0.08] bg-white p-5">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-soft">{t("summaryTitle")}</h4>
                  <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    {summary.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-slate-soft">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-xs text-slate-soft">{t("noPrices")}</p>
                </div>
              </div>
            )}
          </fieldset>

          {stepError && (
            <p role="alert" className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#b91c1c]">
              <AlertCircle aria-hidden="true" className="h-4 w-4" />
              {t("selectOne")}
            </p>
          )}
          {typeof status === "object" && (
            <div role="alert" className="mt-5 flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{te(status.error)}</p>
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button type="button" onClick={back} className={buttonClass("outline-dark", "md")}>
                <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
                {t("back")}
              </button>
            ) : (
              <span />
            )}
            {step < TOTAL ? (
              <button type="button" onClick={next} className={buttonClass("primary", "md")}>
                {t("next")}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-dark", "md", "border-[#1fa855]/40 text-[#137a3c] hover:border-[#1fa855] hover:text-[#137a3c]")}>
                  <WhatsAppIcon className="h-5 w-5" />
                  {t("sendWhatsapp")}
                </a>
                <button type="submit" disabled={isSubmitting} className={buttonClass("primary", "md")}>
                  {isSubmitting ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Send aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />}
                  {isSubmitting ? t("sending") : t("sendRequest")}
                </button>
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
