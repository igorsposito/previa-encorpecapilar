"use client";
import { useSyncExternalStore } from "react";

/** Sinal global: o preloader terminou e a intro do hero pode começar. */
let done = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => done, () => false);
}
