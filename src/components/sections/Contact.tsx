import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { phoneHref, siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export async function Contact() {
  const t = await getTranslations();
  const { email, phone } = siteConfig.contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className="cv-auto relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute end-[-10%] top-10 h-96 w-96 rounded-full bg-brand-blue/15 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="contact-title" eyebrow={t("contact.eyebrow")} title={t("contact.title")} subtitle={t("contact.subtitle")} />
        <div className="mt-16 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal className="glass flex flex-col rounded-3xl p-7 sm:p-9">
            <h3 className="text-2xl font-bold text-white">{t("contact.infoTitle")}</h3>
            <p className="mt-3 text-muted">{t("contact.infoText")}</p>
            {email && (
              <a
                href={`mailto:${email}`}
                className="mt-8 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-violet p-4 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Mail aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-white/80">{t("contact.email")}</span>
                  <bdi dir="ltr" className="break-all">{email}</bdi>
                </span>
              </a>
            )}
            <ul className="mt-6 space-y-3">
              {phone && (
                <li>
                  <a href={phoneHref(phone)} className="card3d card3d-flat flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 text-white/90 transition-colors hover:bg-white/[0.05]">
                    <Phone aria-hidden="true" className="h-5 w-5 text-brand-cyan" />
                    <span>
                      <span className="block text-xs text-muted">{t("contact.phone")}</span>
                      <bdi dir="ltr">{phone}</bdi>
                    </span>
                  </a>
                </li>
              )}
              <li className="card3d card3d-flat flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 text-white/90">
                <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-cyan" />
                <span>
                  <span className="block text-xs text-muted">{t("contact.locationLabel")}</span>
                  {t("contact.location")}
                </span>
              </li>
              <li className="card3d card3d-flat flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 text-white/90">
                <Globe aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-cyan" />
                <span>
                  <span className="block font-semibold text-white">{t("contact.provincesTitle")}</span>
                  <span className="mt-0.5 block text-sm text-muted" dir="ltr">{t("contact.provinces")}</span>
                </span>
              </li>
              <li className="card3d card3d-flat flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 text-white/90">
                <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-cyan" />
                <span>
                  <span className="block text-xs text-muted">{t("contact.hoursLabel")}</span>
                  {t("contact.hours")}
                </span>
              </li>
            </ul>
            <div className="mt-auto pt-10">
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/85">{t("contact.nextTitle")}</h4>
              <ol className="mt-5 space-y-4">
                {(t.raw("contact.next") as string[]).map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span aria-hidden="true" dir="ltr" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-xs font-bold text-brand-cyan">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-white/80">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card3d card3d-flat relative rounded-3xl border border-white/[0.08] bg-ink-800/70 p-6 sm:p-9">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
