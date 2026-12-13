"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Gauge, Languages, Smartphone } from "lucide-react";
import { useRef, type ReactNode } from "react";

export function HeroVisual({ alt, laptop, phone }: { alt: string; laptop: ReactNode; phone: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const laptopY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className="relative mx-auto w-full max-w-[640px] [perspective:1600px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,255,0.35),transparent)] blur-2xl" />
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative" aria-hidden="true">
        {/* Laptop */}
        <motion.div style={{ y: laptopY }} className="relative animate-float-slow">
          <div className="rounded-t-[1.1rem] border border-white/15 bg-[#0b0e17] p-[2.2%] pb-[2.6%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)_inset]">
            <div className="mb-[1.2%] flex justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
            <div className="overflow-hidden rounded-[0.35rem] ring-1 ring-white/10">
              {laptop}
            </div>
          </div>
          <div className="relative mx-[-6%] h-3.5 rounded-b-[1.2rem] bg-gradient-to-b from-[#c9ccd6] to-[#7d8191] sm:h-4">
            <span className="absolute start-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#9a9eab] rtl:translate-x-1/2" />
          </div>
          <div className="mx-auto mt-1 h-6 w-[90%] rounded-[50%] bg-black/50 blur-xl" />
        </motion.div>

        {/* Phone */}
        <motion.div
          style={{ y: phoneY }}
          className="absolute -bottom-[6%] end-[-2%] w-[30%] min-w-[110px] animate-float sm:end-[-6%]"
        >
          <div className="rounded-[1.6rem] border border-white/20 bg-[#0b0e17] p-[5%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
            <div className="relative overflow-hidden rounded-[1.15rem]">
              <span className="absolute start-1/2 top-[1.5%] z-10 h-[3%] w-[30%] -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
              {phone}
            </div>
          </div>
        </motion.div>

        {/* Floating glass badges */}
        <div className="glass absolute -start-[4%] top-[10%] hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl sm:flex">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-blue/30 text-brand-cyan">
            <Gauge className="h-4 w-4" />
          </span>
          <span className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} className="block h-4 w-1.5 rounded-full bg-gradient-to-t from-brand-blue to-brand-cyan" style={{ opacity: 0.4 + i * 0.15 }} />
            ))}
          </span>
        </div>
        <div className="glass absolute start-[6%] -bottom-[4%] hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-white shadow-xl sm:flex">
          <Languages className="h-4 w-4 text-brand-violet" />
          <span dir="ltr">EN · RU · עב</span>
        </div>
        <div className="glass absolute end-[2%] -top-[6%] hidden items-center gap-2 rounded-2xl px-3 py-2 text-white shadow-xl md:flex">
          <Smartphone className="h-4 w-4 text-brand-cyan" />
          <span className="h-1.5 w-10 rounded-full bg-white/25" />
        </div>
      </motion.div>
    </div>
  );
}
