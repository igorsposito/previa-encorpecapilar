"use client";
import { useState } from "react";
import { faq } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="duvidas" className="bg-stone py-sec">
      <div className="container-lux grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-x-24">
        <div className="lg:sticky lg:top-[calc(84px+3rem)]">
          <SplitText text="Perguntas que *ouvimos* todos os dias." className="title title-md" />
          <Reveal className="mt-6">
            <p className="lead">Se a sua dúvida não estiver aqui, a nossa equipe responde pelo WhatsApp.</p>
          </Reveal>
          <Reveal className="mt-9">
            <Button href={waLink()} variant="line">
              Tirar uma dúvida
            </Button>
          </Reveal>
        </div>

        <div className="border-t border-ouro-ink/25">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05} className="relative border-b border-ouro-ink/25">
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-px h-px origin-left transition-transform duration-1000 ease-lux [background:var(--ouro-linha-ink)] ${isOpen ? "scale-x-100" : "scale-x-0"}`}
                />
                <h3>
                  <button
                    type="button"
                    id={`faq-b${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={`flex w-full items-center justify-between gap-6 py-7 text-left font-title text-[clamp(1.2rem,1.05rem+.6vw,1.6rem)] font-light leading-snug tracking-[-0.01em] transition-colors hover:text-ouro-ink ${
                      isOpen ? "text-ouro-ink" : "text-ink"
                    }`}
                  >
                    {f.q}
                    <span
                      aria-hidden
                      className={`relative h-[22px] w-[22px] shrink-0 transition-transform duration-700 ease-lux before:absolute before:inset-x-0 before:top-1/2 before:h-px before:[background:var(--ouro-grad-ink)] after:absolute after:inset-x-0 after:top-1/2 after:h-px after:rotate-90 after:[background:var(--ouro-grad-ink)] ${
                        isOpen ? "rotate-[135deg]" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-b${i}`}
                  className={`grid transition-[grid-template-rows] duration-700 ease-lux ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-[40em] pb-8 text-ink-soft transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100 delay-100" : "-translate-y-1.5 opacity-0"}`}
                    >
                      {f.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
