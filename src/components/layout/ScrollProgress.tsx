"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useTranslations } from "next-intl";

export function ScrollProgress() {
  const t = useTranslations("common");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      role="presentation"
      aria-hidden="true"
      title={t("scrollProgress")}
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan rtl:origin-right"
    />
  );
}
