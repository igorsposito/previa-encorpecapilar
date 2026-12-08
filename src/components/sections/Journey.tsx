"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { journey } from "@/data/content";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

function useDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

/**
 * Timeline do paciente. Desktop: a seção fica presa (sticky) e a linha dourada
 * se preenche no scroll, acendendo cada etapa. Mobile: linha vertical.
 */
export default function Journey() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const desktop = useDesktop();
  const reduced = useReducedMotionSafe();
  const n = journey.length;

  const { scrollYProgress: pinP } = useScroll({ target: section, offset: ["start start", "end end"] });
  const { scrollYProgress: listP } = useScroll({ target: list, offset: ["start 0.72", "end 0.55"] });
  const progress = desktop ? pinP : listP;
  const fill = useSpring(progress, { stiffness: 90, damping: 24, mass: 0.4 });
  const [active, setActive] = useState(0);
  // com "reduzir movimento", todas as etapas já aparecem acesas
  useEffect(() => {
    if (reduced) setActive(n - 1);
  }, [reduced, n]);

  useMotionValueEvent(progress, "change", (v) => {
    if (reduced) return;
    setActive(Math.min(n - 1, Math.floor(v * (n - 1) + 0.04)));
  });

  return (
    <section id="jornada" ref={section} className="bg-night-2 relative lg:h-[260vh]">
      <div className="relative py-sec lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0 lg:pt-[84px]">
        <div className="container-lux">
          <div className="mb-[clamp(3rem,6vw,4.5rem)] grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-x-20">
            <div>
              <SplitText text="Do primeiro contato ao *acompanhamento.*" className="title" />
            </div>
            <Reveal>
              <p className="lead">Você sabe exatamente o que acontece em cada etapa. Sem pressa, sem surpresas e com a equipe por perto do início ao fim.</p>
            </Reveal>
          </div>

          <div ref={list} className="relative pl-10 lg:pl-0 lg:pt-14">
            {/* trilho + preenchimento dourado */}
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-ouro/20 lg:inset-x-0 lg:bottom-auto lg:top-[6px] lg:h-px lg:w-auto" />
            <motion.span
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top [background:var(--ouro-linha-v)] lg:inset-x-0 lg:bottom-auto lg:top-[6px] lg:h-px lg:w-auto lg:origin-left lg:[background:var(--ouro-linha)]"
              style={reduced ? undefined : desktop ? { scaleX: fill, scaleY: 1 } : { scaleY: fill, scaleX: 1 }}
            />
            <ol className="grid gap-10 lg:grid-cols-5 lg:gap-8">
              {journey.map((s, i) => {
                const on = i <= active;
                return (
                  <li key={s.title} className="relative">
                    <span
                      aria-hidden
                      className={`absolute -left-10 top-1 h-[13px] w-[13px] rounded-full transition-all duration-700 lg:-top-14 lg:left-0 ${
                        on ? "shadow-[0_0_18px_rgba(233,207,140,.55)] [background:var(--ouro-grad)]" : "bg-preto-2 shadow-[inset_0_0_0_1px_rgba(212,175,106,.45)]"
                      }`}
                    >
                      <span className={`absolute -inset-[9px] rounded-full border border-ouro/50 transition-all duration-700 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                    </span>
                    <span className={`font-title text-[0.95rem] font-extralight tracking-[0.12em] transition-colors duration-700 ${on ? "text-ouro" : "text-ivory/40"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`mb-3 mt-1.5 font-title text-[clamp(1.45rem,1.2rem+.8vw,1.9rem)] font-light leading-[1.15] tracking-[-0.015em] transition-colors duration-700 ${
                        on ? "text-ivory" : "text-ivory/55"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className={`max-w-[26em] text-[0.94rem] transition-colors duration-700 ${on ? "text-ivory/70" : "text-ivory/45"}`}>{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
