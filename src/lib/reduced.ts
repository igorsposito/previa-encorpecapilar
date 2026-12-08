"use client";
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * "Reduzir movimento" do aparelho, seguro para hidratação.
 * No servidor e na hidratação vale sempre false (o HTML do servidor e o do celular ficam iguais);
 * logo depois o React renderiza de novo com o valor real do aparelho.
 * Use só para ajustar comportamento e duração, nunca para trocar o `initial` de um elemento.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
