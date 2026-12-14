"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { serviceTypes, type ServiceType } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactValues } from "@/lib/lead-schema";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { track } from "@/lib/analytics";
import { provinces } from "@/data/canada-locations";
import { buttonClass } from "@/components/ui/button-styles";
import { Field, inputClass } from "./Field";
import { submitLead } from "./submit-lead";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; code: string };

type Props = {
  /** Analytics / email label for this form instance. */
  formId?: string;
  /** Prefix for element ids, so two forms can live on one page. */
  idPrefix?: string;
  /** Hide the budget field (shorter form for ad landing pages). */
  compact?: boolean;
  defaultType?: ServiceType;
  submitLabel?: string;
};

export function ProvinceOptions({ locale, outsideLabel }: { locale: string; outsideLabel: string }) {
  return (
    <>
      {provinces.map((p) => (
        <option key={p.provinceCode} value={p.provinceCode} className="bg-ink-800">
          {locale === "fr" ? p.provinceFr : p.province}
        </option>
      ))}
      <option value="OUT" className="bg-ink-800">
        {outsideLabel}
      </option>
    </>
  );
}

export const selectClass = `appearance-none bg-[length:1.1rem] bg-[position:right_1rem_center] bg-no-repeat pe-10 rtl:bg-[position:left_1rem_center] [background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")]`;

export function ContactForm({ formId = "contact", idPrefix = "cf", compact = false, defaultType, submitLabel }: Props = {}) {
  const t = useTranslations("contact");
  const te = useTranslations("errors");
  const locale = useLocale() as "en" | "fr" | "ru" | "he";
  const id = (k: string) => `${idPrefix}-${k}`;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt] = useState(() => Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", type: defaultType, budget: "", message: "", province: "", marketingOptIn: false },
  });

  useEffect(() => {
    const onSelect = (e: Event) => {
      const type = (e as CustomEvent<ServiceType>).detail;
      if (serviceTypes.includes(type)) setValue("type", type, { shouldValidate: true });
      setStatus({ kind: "idle" });
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, [setValue]);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  const err = (k: keyof ContactValues) => (errors[k]?.message ? te(errors[k]!.message as string) : undefined);
  const aria = (k: keyof ContactValues) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${idPrefix}-${k}-error` : undefined,
  });

  const send = async (values: ContactValues, website: string) => {
    setStatus({ kind: "idle" });
    const res = await submitLead({ source: "contact", data: values, website, startedAt, locale, formId });
    if (res.ok) {
      track("generate_lead", { form_id: formId, service_type: values.type, selected_province: values.province || undefined, transaction_id: res.leadId });
      setStatus({ kind: "success" });
      reset();
      return;
    }
    track("form_error", { form_id: formId, error_code: res.error });
    if (res.fields) {
      for (const [k, msg] of Object.entries(res.fields)) setError(k as keyof ContactValues, { message: msg });
    }
    setStatus({ kind: "error", code: res.error });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const website = (e.currentTarget.elements.namedItem("dkol_hp_field") as HTMLInputElement | null)?.value ?? "";
    return handleSubmit(
      (values) => send(values, website),
      () => track("form_error", { form_id: formId, error_code: "validation" }),
    )(e);
  };

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.06] p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="h-14 w-14 text-emerald-400" />
        <h3 className="mt-5 text-2xl font-bold text-white">{t("form.successTitle")}</h3>
        <p className="mt-2 max-w-sm text-muted">{t("form.successText")}</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClass("ghost", "md", "mt-8")}>
          {t("form.sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate data-form-id={formId} className="grid gap-5 sm:grid-cols-2" aria-describedby={id("required-note")}>
      {/* Honeypot: invisible to people, tempting to bots */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
                  Leave this field empty
                  <input type="text" name="dkol_hp_field" tabIndex={-1} autoComplete="new-password" data-1p-ignore data-lpignore="true" data-form-type="other" defaultValue="" />
        </label>
      </div>

      <Field id={id("name")} label={t("form.name")} required requiredLabel={t("form.required")} error={err("name")}>
        <input id={id("name")} type="text" autoComplete="name" placeholder={t("form.namePlaceholder")} className={inputClass(false, !!errors.name)} {...aria("name")} {...register("name")} />
      </Field>
      <Field id={id("phone")} label={t("form.phone")} required requiredLabel={t("form.required")} error={err("phone")}>
        <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder={t("form.phonePlaceholder")} className={`${inputClass(false, !!errors.phone)} rtl:text-right`} {...aria("phone")} {...register("phone")} />
      </Field>
      <Field id={id("email")} label={t("form.email")} required requiredLabel={t("form.required")} error={err("email")}>
        <input id={id("email")} type="email" inputMode="email" autoComplete="email" dir="ltr" placeholder={t("form.emailPlaceholder")} className={`${inputClass(false, !!errors.email)} rtl:text-right`} {...aria("email")} {...register("email")} />
      </Field>
      <Field id={id("type")} label={t("form.type")} required requiredLabel={t("form.required")} error={err("type")}>
        <select id={id("type")} className={`${inputClass(false, !!errors.type)} ${selectClass}`} {...aria("type")} {...register("type")}>
          <option value="" disabled className="bg-ink-800">
            {t("form.typePlaceholder")}
          </option>
          {serviceTypes.map((s) => (
            <option key={s} value={s} className="bg-ink-800">
              {t(`types.${s}`)}
            </option>
          ))}
        </select>
      </Field>
      {!compact && (
        <Field id={id("budget")} label={t("form.budget")} optionalLabel={t("form.optional")} error={err("budget")}>
          <input id={id("budget")} type="text" placeholder={t("form.budgetPlaceholder")} className={inputClass(false, !!errors.budget)} {...aria("budget")} {...register("budget")} />
        </Field>
      )}
      <Field id={id("province")} label={t("form.province")} optionalLabel={t("form.optional")} error={err("province")} className={compact ? "sm:col-span-2" : undefined}>
        <select id={id("province")} className={`${inputClass(false, !!errors.province)} ${selectClass}`} {...aria("province")} {...register("province")}>
          <option value="" className="bg-ink-800">
            {t("form.provincePlaceholder")}
          </option>
          <ProvinceOptions locale={locale} outsideLabel={t("form.outsideCanada")} />
        </select>
      </Field>
      <Field id={id("message")} label={t("form.message")} required requiredLabel={t("form.required")} error={err("message")} className="sm:col-span-2">
        <textarea id={id("message")} rows={5} placeholder={t("form.messagePlaceholder")} className={`${inputClass(false, !!errors.message)} resize-y`} {...aria("message")} {...register("message")} />
      </Field>

      <label htmlFor={id("optin")} className="flex items-start gap-3 text-sm leading-relaxed text-white/75 sm:col-span-2">
        <input id={id("optin")} type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-brand-blue" {...register("marketingOptIn")} />
        <span>{t("form.marketingOptIn")}</span>
      </label>

      {status.kind === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100 sm:col-span-2">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
          <div>
            <p>{te(status.code)}</p>
            {status.code !== "validation" && siteConfig.contact.email && (
              <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 inline-block font-semibold text-white underline underline-offset-4">
                <bdi dir="ltr">{siteConfig.contact.email}</bdi>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={id("required-note")} className="text-xs leading-relaxed text-white/60">
          {t("form.consent")}{" "}
          <a href={`/${locale}/privacy`} className="text-white/85 underline underline-offset-2 hover:text-white">
            {t("form.privacy")}
          </a>
          .
        </p>
        <button type="submit" disabled={isSubmitting} className={buttonClass("primary", "lg", "shrink-0")}>
          {isSubmitting ? <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> : <Send aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />}
          {isSubmitting ? t("form.sending") : (submitLabel ?? t("form.submit"))}
        </button>
      </div>
    </form>
  );
}
