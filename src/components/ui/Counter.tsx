"use client";
import { animate, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { useEffect, useRef, useState } from "react";

/** Contador que anima ao entrar na tela. */
export default function Counter({ to, duration = 2.4, className }: { to: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotionSafe();
  const fmt = (v: number) => Math.round(v).toLocaleString("pt-BR");
  const [val, setVal] = useState(fmt(0));

  useEffect(() => {
    if (reduced) {
      setVal(fmt(to));
      return;
    }
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(fmt(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className={className} aria-label={fmt(to)}>
      <span aria-hidden>{val}</span>
    </span>
  );
}
