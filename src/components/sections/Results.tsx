"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { cases } from "@/data/content";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Photo from "@/components/ui/Photo";
import BeforeAfter from "@/components/ui/BeforeAfter";

export default function Results() {
  const [idx, setIdx] = useState(0);
  const c = cases[idx];
  // montagem pronta (imagem fixa) até chegarem as fotos separadas de antes e depois
  const montage = cases.some((k) => k.montage);

  return (
    <section id="resultados" className="bg-stone py-sec">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-x-24">
        <div>
          <SplitText text="Naturalidade que se *percebe* nos detalhes." className="title" />
          <Reveal className="mt-6">
            <p className="lead">
              {montage ? "" : "Arraste para comparar. "}Cada caso é planejado de forma individual, respeitando as características dos fios, o formato do rosto e a área doadora de
              cada paciente.
            </p>
          </Reveal>
          <Reveal className="relative mt-8 max-w-[30em] pl-5 text-[0.82rem] text-ink-soft before:absolute before:inset-y-1 before:left-0 before:w-px before:bg-[linear-gradient(180deg,#7A5A24,#b48a45,#7A5A24)]">
            <p>Resultados variam de acordo com cada paciente. Imagens publicadas com autorização.</p>
          </Reveal>
          <Reveal className="mt-6 flex gap-7">
            <div role="group" aria-label="Escolher caso" className="flex gap-7">
              {cases.map((k, i) => (
                <button
                  key={k.label}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => setIdx(i)}
                  className={`relative py-2 text-[0.7rem] uppercase tracking-[0.22em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-700 after:[background:var(--ouro-linha-ink)] ${
                    i === idx ? "text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0"
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* CONFIRMAR COM CLIENTE: fotos de antes e depois autorizadas (src/data/content.ts) */}
        {montage ? (
          <Photo className="aspect-square w-full" frame="right">
            <AnimatePresence initial={false}>
              <motion.div
                key={c.label}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                {c.montage ? (
                  <Image src={c.montage} alt={c.montageAlt ?? c.region} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <BeforeAfter before={c.before} after={c.after} region={c.region} resetKey={c.label} />
                )}
              </motion.div>
            </AnimatePresence>
          </Photo>
        ) : (
          <Photo className="w-full">
            <BeforeAfter before={c.before} after={c.after} region={c.region} resetKey={c.label} />
          </Photo>
        )}
      </div>
    </section>
  );
}
