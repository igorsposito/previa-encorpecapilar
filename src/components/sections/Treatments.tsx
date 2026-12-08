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

        <div className="grid gap-6 md:grid-cols-2 min-[1100px]:grid-cols-3">
          {treatments.map((t, i) => (
            <Reveal
              key={t.title}
              delay={i * 0.1}
              as="article"
              className={treatments.length % 2 === 1 && i === treatments.length - 1 ? "md:col-span-2 min-[1100px]:col-span-1" : ""}
            >
              <div className="card flex h-full min-h-[460px] flex-col p-[clamp(2rem,3vw,2.8rem)]">
                <div className="flex items-start justify-between">
                  <TreatmentIcon name={t.icon} className="h-[76px] w-[76px]" />
                  <span className="font-title text-base font-extralight tracking-[0.1em] text-ivory/45">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-auto pt-12 font-title text-[clamp(1.6rem,1.3rem+.9vw,2.1rem)] font-light leading-[1.12] tracking-[-0.02em]">{t.title}</h3>
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-ouro">{t.sub}</p>
                <span className="rule my-7 opacity-40" />
                <p className="text-[0.95rem] text-ivory/70">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
