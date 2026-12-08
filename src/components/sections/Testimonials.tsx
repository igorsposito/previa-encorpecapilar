"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { testimonials } from "@/data/content";
import { EASE } from "@/lib/motion";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import { Arrow, QuoteMark } from "@/components/ui/Icons";

const AUTOPLAY_MS = 8000;

/** Renderiza *destaques* em dourado. */
function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((p, i) =>
        p.startsWith("*") ? (
          <span key={i} className="hl">
            {p.slice(1, -1)}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

export default function Testimonials() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  // vídeo tocando: o carrossel não troca sozinho
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.35 });
  const reduced = useReducedMotionSafe();
  const total = testimonials.length;
  const go = useCallback(
    (i: number) => {
      setPlaying(false);
      setCur((i + total) % total);
    },
    [total],
  );
  const t = testimonials[cur];
  const running = inView && !paused && !reduced && !playing;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(cur + 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [cur, running, go]);

  const touchX = useRef<number | null>(null);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="depoimentos" className="bg-night py-sec">
      <div className="container-lux">
        <div className="mb-[clamp(3rem,6vw,5rem)]">
          <SplitText text="Histórias de quem viveu a *jornada.*" className="title title-md" />
        </div>

        <div
          ref={box}
          className="grid gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div aria-live="polite" className="grid">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={cur}
                aria-roledescription="slide"
                aria-label={`${cur + 1} de ${total}`}
                className="grid items-center gap-10 [grid-area:1/1] min-[900px]:grid-cols-[minmax(260px,360px)_1fr] min-[900px]:gap-x-[clamp(3rem,7vw,7rem)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <motion.div
                  className="gold-border group relative mx-auto aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-[10px] bg-preto min-[900px]:mx-0"
                  initial={{ y: 18, scale: 0.98 }}
                  animate={{ y: 0, scale: 1 }}
                  transition={{ duration: 1.2, ease: EASE }}
                >
                  {playing ? (
                    <video
                      src={t.video}
                      poster={t.poster}
                      controls
                      autoPlay
                      playsInline
                      onEnded={() => setPlaying(false)}
                      className="absolute inset-0 h-full w-full rounded-[inherit] object-cover"
                    >
                      Seu navegador não reproduz vídeos.
                    </video>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      aria-label={`Assistir ao depoimento de ${t.name}`}
                      className="absolute inset-0 block h-full w-full"
                    >
                      <Image
                        src={t.poster}
                        alt={`${t.name}, paciente da Encorpe, gravando o depoimento na clínica`}
                        fill
                        sizes="(min-width: 900px) 360px, 90vw"
                        className="object-cover transition-[scale] duration-1000 ease-lux group-hover:scale-[1.04]"
                      />
                      <span className="pulse-ring absolute left-1/2 top-1/2 z-[3] grid h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_14px_40px_-10px_rgba(233,207,140,.5),inset_0_1px_0_rgba(255,250,230,.6)] transition-transform duration-500 [background:var(--ouro-grad)] [background-size:200%_auto] group-hover:scale-110">
                        <svg viewBox="0 0 24 24" className="ml-1 h-[22px] w-[22px] fill-preto" aria-hidden>
                          <path d="M6 3.5 L20 12 L6 20.5 Z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </motion.div>

                <motion.blockquote
                  initial={{ y: 24, filter: "blur(4px)" }}
                  animate={{ y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
                >
                  <QuoteMark className="mb-6 w-[clamp(54px,6vw,80px)]" />
                  <p className="font-title text-[clamp(2rem,1.3rem+2.6vw,3.6rem)] font-extralight leading-[1.06] tracking-[-0.025em]">
                    <Accent text={t.title} />
                  </p>
                  <p className="mt-6 max-w-[30em] font-title text-[clamp(1.1rem,1rem+.45vw,1.4rem)] font-light leading-relaxed text-ivory/70">{t.text}</p>
                  <footer className="mt-9 flex items-center gap-4">
                    <div>
                      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.22em]">{t.name}</p>
                      <p className="text-[0.82rem] text-ivory/70">{t.info}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-6 min-[900px]:pl-[calc(min(360px,100%)+clamp(3rem,7vw,7rem))]">
            {[
              { label: "Depoimento anterior", left: true, fn: () => go(cur - 1) },
              { label: "Próximo depoimento", left: false, fn: () => go(cur + 1) },
            ].map((b) => (
              <button key={b.label} type="button" onClick={b.fn} aria-label={b.label} className="gold-border grid h-14 w-14 place-items-center rounded-full text-ouro-claro">
                  <Arrow left={b.left} className="h-5 w-5" />
                </button>
            ))}
            <span aria-hidden className="min-w-[5.5ch] font-title text-[1.05rem] font-extralight tracking-[0.12em] text-ivory/70">
              <b className="font-light text-ouro-claro">{pad(cur + 1)}</b> / {pad(total)}
            </span>
            <span aria-hidden className="relative h-px max-w-[220px] flex-1 overflow-hidden bg-ouro/20">
              <motion.span
                key={`${cur}-${running}`}
                className="absolute inset-0 origin-left [background:var(--ouro-linha)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: running ? 1 : 0 }}
                transition={{ duration: running ? AUTOPLAY_MS / 1000 : 0.3, ease: "linear" }}
              />
            </span>
          </div>
        </div>

        <p className="mt-12 text-[0.78rem] text-ivory/45">
          Depoimentos reais, publicados com autorização dos pacientes. Os resultados variam de pessoa para pessoa.
        </p>
      </div>
    </section>
  );
}
