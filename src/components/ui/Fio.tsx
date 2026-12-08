"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";

const PATHS = {
  a: ["M-10 86 C 220 30, 420 118, 720 64 S 1180 8, 1450 52", "M-10 96 C 260 52, 460 120, 760 76 S 1220 26, 1450 66"],
  b: ["M-10 40 C 300 100, 520 10, 820 58 S 1260 110, 1450 48", "M-10 52 C 320 110, 560 26, 860 70 S 1280 116, 1450 62"],
};

/** "Fios": linhas curvas douradas, como fios de cabelo, que se desenham no scroll. Usado como divisor entre seções. */
export default function Fio({ variant = "a" }: { variant?: keyof typeof PATHS }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.35"] });
  const spring = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.4 });
  const length = useTransform(spring, (v) => (reduced ? 1 : Math.min(1, Math.max(0.001, v))));
  const [p1, p2] = PATHS[variant];

  return (
    <div ref={ref} aria-hidden className="pointer-events-none relative z-[2] h-0">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none" className="absolute -top-[60px] left-0 h-[120px] w-full overflow-visible">
        <motion.path d={p1} stroke="url(#g-ouro)" strokeWidth={1} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: length }} />
        <motion.path d={p2} stroke="url(#g-ouro)" strokeWidth={1} strokeLinecap="round" vectorEffect="non-scaling-stroke" strokeOpacity={0.45} style={{ pathLength: length }} />
      </svg>
    </div>
  );
}
