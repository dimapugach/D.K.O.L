import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Estimate } from "@/components/sections/Estimate";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/JsonLd";
import { RestoreSection } from "@/components/layout/RestoreSection";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Each section is its own Suspense boundary so React hydrates them as
  // separate small tasks (selective hydration) instead of one long task.
  return (
    <>
      <JsonLd locale={locale} />
      <RestoreSection />
      <Hero />
      <Suspense>
        <Services />
      </Suspense>
      <Suspense>
        <WhyUs />
      </Suspense>
      <Suspense>
        <Portfolio />
      </Suspense>
      <Suspense>
        <Process />
      </Suspense>
      <Suspense>
        <Pricing />
      </Suspense>
      <Suspense>
        <Estimate />
      </Suspense>
      <Suspense>
        <About />
      </Suspense>
      <Suspense>
        <Faq />
      </Suspense>
      <Suspense>
        <CtaBanner />
      </Suspense>
      <Suspense>
        <Contact />
      </Suspense>
    </>
  );
}
