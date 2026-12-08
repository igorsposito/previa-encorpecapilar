"use client";
import { MotionConfig } from "framer-motion";

/**
 * Com "reduzir movimento" ativo no aparelho, o framer-motion corta os deslocamentos,
 * zooms e parallax e mantém só o fade: o conteúdo aparece normalmente, sem movimento.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
