"use client";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_IO } from "@/lib/motion";

/** Linha fina dourada que se desenha ao entrar na tela. */
export default function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={`rule ${className}`}
      initial={reduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.8, ease: EASE_IO, delay }}
    />
  );
}
