"use client";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { EASE } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "p" | "li" | "span" | "article";
};

/** Fade + subida ao entrar na tela. */
export default function Reveal({ children, className, delay = 0, y = 40, as = "div" }: Props) {
  const reduced = useReducedMotionSafe();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduced ? { duration: 0.4 } : { duration: 1.3, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}
