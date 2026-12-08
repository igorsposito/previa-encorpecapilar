"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import Placeholder from "./Placeholder";

type Props = { before?: string; after?: string; region: string; resetKey?: string };

/** Comparador antes e depois arrastável (mouse, toque e teclado), com alça dourada. */
export default function BeforeAfter({ before, after, region, resetKey }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const reduced = useReducedMotionSafe();
  const hint = useRef<ReturnType<typeof animate> | null>(null);

  // dica de arraste ao entrar na tela
  useEffect(() => {
    if (!inView || reduced) return;
    const t = setTimeout(() => {
      hint.current = animate(50, [50, 64, 38, 50], { duration: 2.9, ease: "easeInOut", onUpdate: setPos });
    }, 900);
    return () => clearTimeout(t);
  }, [inView, reduced]);

  // troca de caso: volta suavemente ao centro
  useEffect(() => {
    if (!resetKey) return;
    const c = animate(pos, 50, { duration: 0.8, ease: [0.22, 1, 0.36, 1], onUpdate: setPos });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const fromX = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Comparar antes e depois"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(pos)}%`}
      className="relative aspect-[4/3.4] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-preto-2"
      style={{ ["--pos" as string]: `${pos}%` }}
      onPointerDown={(e) => {
        dragging.current = true;
        hint.current?.stop();
        e.currentTarget.setPointerCapture(e.pointerId);
        fromX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && fromX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        const step: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 };
        if (e.key in step) {
          e.preventDefault();
          setPos((p) => Math.max(0, Math.min(100, p + step[e.key])));
        }
        if (e.key === "Home") setPos(0);
        if (e.key === "End") setPos(100);
      }}
    >
      <div className="absolute inset-0">
        {before ? (
          <Image src={before} alt={`Antes: ${region}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        ) : (
          <Placeholder caption={`Antes · ${region}`} className="pr-[50%] max-sm:[&_.ph-k]:hidden" />
        )}
      </div>
      <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 var(--pos))" }}>
        {after ? (
          <Image src={after} alt={`Depois: ${region}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        ) : (
          <Placeholder caption={`Depois · ${region}`} warm className="pl-[50%] max-sm:[&_.ph-k]:hidden" />
        )}
      </div>
      <span className="absolute bottom-5 left-6 z-[3] text-[0.66rem] uppercase tracking-[0.3em] text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">Antes</span>
      <span className="absolute bottom-5 right-6 z-[3] text-[0.66rem] uppercase tracking-[0.3em] text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">Depois</span>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 z-[4] w-px -translate-x-1/2 [background:var(--ouro-linha-v)]" style={{ left: "var(--pos)" }} />
      <span
        aria-hidden
        className="absolute top-1/2 z-[5] grid h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_10px_30px_-8px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,250,230,.6)] [background:var(--ouro-grad)] [background-size:200%_auto] after:absolute after:-inset-2 after:rounded-full after:border after:border-ouro-claro/50"
        style={{ left: "var(--pos)" }}
      >
        <svg viewBox="0 0 24 24" className="h-[26px] w-[26px]" fill="none" stroke="#0B0A09" strokeWidth={1.4}>
          <path d="M9 6 L3 12 L9 18 M15 6 L21 12 L15 18" />
        </svg>
      </span>
    </div>
  );
}
