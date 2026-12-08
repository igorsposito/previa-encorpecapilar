"use client";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { EASE_IO } from "@/lib/motion";

/** Linha fina dourada que se desenha ao entrar na tela. */
export default function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.span
      aria-hidden
      className={`rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={reduced ? { duration: 0.01 } : { duration: 1.8, ease: EASE_IO, delay }}
    />
  );
}
