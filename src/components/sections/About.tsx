import { site } from "@/config/site";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Rule from "@/components/ui/Rule";
import Photo from "@/components/ui/Photo";
import Counter from "@/components/ui/Counter";

const doctors = [
  {
    ...site.founder,
    photo: "/img/ricardo.jpg",
    alt: "Dr. Ricardo Alves Ruas Mota, de braços cruzados no consultório da Encorpe",
    pos: "2% 0%",
    crm: site.founder.registro,
    frame: "right" as const,
  },
  {
    ...site.technicalLead,
    photo: "/img/rodrigo.jpg",
    alt: "Dr. Rodrigo Garcia Simões Milnyczul Jorge sorrindo, sentado à mesa do consultório",
    pos: "50% 30%",
    frame: "left" as const,
  },
];

export default function About() {
  return (
    <section id="clinica" className="bg-stone py-sec">
      <div className="container-lux">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:gap-x-24">
          <div>
            <SplitText text="Uma clínica construída sobre *cuidado* e precisão." className="title" />
          </div>
          <div className="text-ink-soft">
            <Reveal>
              <p className="lead !text-ink">
                A Encorpe nasceu do trabalho do Dr. Ricardo Alves Ruas Mota, que construiu seu nome em Vitória da Conquista com dedicação à estética capilar.
              </p>
            </Reveal>
            {/* CONFIRMAR COM CLIENTE: texto institucional */}
            <Reveal className="mt-4">
              <p>
                Hoje, a clínica reúne uma equipe dedicada a cada etapa da jornada: da primeira conversa ao acompanhamento depois do procedimento. Aqui, cada
                paciente é ouvido com calma, avaliado de forma individual e orientado com transparência sobre o que é possível para o seu caso.
              </p>
            </Reveal>
            <Reveal className="mt-8 text-[0.72rem] uppercase tracking-[0.22em] text-ouro-ink">
              Desde a fundação, um só compromisso: cuidar de perto.
            </Reveal>
          </div>
        </div>

        <div className="mt-[clamp(4rem,8vw,7rem)] grid gap-[clamp(3.5rem,6vw,5rem)] md:grid-cols-2 md:gap-x-[clamp(2rem,5vw,5rem)]">
          {doctors.map((d, i) => (
            <article key={d.name} className="group grid gap-8">
              <Photo
                src={d.photo}
                alt={d.alt}
                objectPosition={d.pos}
                parallax={i === 0 ? 0 : 1}
                frame={d.frame}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="aspect-[4/5] w-full max-w-[520px]"
              />
              <Reveal>
                <h3 className="font-title text-[clamp(1.6rem,1.2rem+1.3vw,2.3rem)] font-light leading-[1.12] tracking-[-0.02em]">{d.name}</h3>
                <p className="mb-4 mt-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-ouro-ink">{d.role}</p>
                <p className="max-w-[32em] text-ink-soft">{d.bio}</p>
                {d.crm && <p className="mt-4 text-[0.76rem] tracking-[0.14em] text-ink-soft">{d.crm}</p>}
              </Reveal>
            </article>
          ))}
        </div>

        <div className="relative mt-[clamp(4.5rem,9vw,8rem)] grid gap-10 pt-[clamp(2.5rem,5vw,3.5rem)] md:grid-cols-3">
          <Rule className="absolute left-0 top-0" />
          {site.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="flex items-baseline font-title text-[clamp(3.2rem,2rem+4vw,5.6rem)] font-extralight leading-none tracking-[-0.04em]">
                {s.prefix && <span className="hl !font-light">{s.prefix}</span>}
                <Counter to={s.value} />
                {s.suffix && <span className="hl !font-light">{s.suffix}</span>}
              </div>
              <p className="mt-3.5 text-[0.74rem] uppercase tracking-[0.2em] text-ink-soft">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
