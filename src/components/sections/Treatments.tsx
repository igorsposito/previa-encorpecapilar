import Image from "next/image";
import { treatments } from "@/data/content";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import { TreatmentIcon } from "@/components/ui/Icons";

export default function Treatments() {
  return (
    <section id="tratamentos" className="bg-night py-sec">
      <div className="container-lux">
        <div className="mb-[clamp(3rem,6vw,5rem)] grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-x-20">
          <div>
            <SplitText text="Cada fio tem uma história. *Cada caso,* um plano." className="title" />
          </div>
          <Reveal>
            <p className="lead">
              Da investigação da queda ao transplante, o tratamento começa sempre pelo diagnóstico. Assim, cada indicação respeita o momento, a saúde e as
              expectativas de quem chega até nós.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 desk:grid-cols-3">
          {treatments.map((t, i) => {
            // em número ímpar de cards, o último ocupa a linha inteira no tablet
            const wide = treatments.length % 2 === 1 && i === treatments.length - 1;
            return (
              <Reveal key={t.title} delay={i * 0.1} as="article" className={wide ? "md:col-span-2 desk:col-span-1" : ""}>
                <div className={`card group flex h-full flex-col ${wide ? "md:flex-row desk:flex-col" : ""}`}>
                  {t.image && (
                    <div
                      className={`relative m-px aspect-[3/2] overflow-hidden rounded-t-[3px] ${wide ? "md:aspect-auto md:w-[46%] md:shrink-0 md:rounded-[3px_0_0_3px] desk:aspect-[3/2] desk:w-auto desk:rounded-[3px_3px_0_0]" : ""}`}
                    >
                      <Image
                        src={t.image}
                        alt={t.imageAlt ?? t.title}
                        fill
                        sizes={wide ? "(min-width: 1200px) 31vw, (min-width: 768px) 44vw, 100vw" : "(min-width: 1200px) 31vw, (min-width: 768px) 46vw, 100vw"}
                        className="object-cover [filter:saturate(.9)_contrast(1.03)_brightness(.92)] transition-[scale] duration-[1.2s] ease-lux group-hover:scale-105"
                      />
                      {/* funde a foto com o card escuro */}
                      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(17,15,13,.85))]" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-[clamp(1.75rem,2.6vw,2.4rem)]">
                    <div className="flex items-start justify-between">
                      <TreatmentIcon name={t.icon} className="h-[60px] w-[60px]" />
                      <span className="font-title text-base font-extralight tracking-[0.1em] text-ivory/45">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-7 font-title text-[clamp(1.6rem,1.3rem+.9vw,2.1rem)] font-light leading-[1.12] tracking-[-0.02em]">{t.title}</h3>
                    <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-ouro">{t.sub}</p>
                    <span className="rule my-6 opacity-40" />
                    <p className="text-[0.95rem] text-ivory/70">{t.text}</p>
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
