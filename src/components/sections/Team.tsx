"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Photo from "@/components/ui/Photo";
import Placeholder from "@/components/ui/Placeholder";
import { LensIcon } from "@/components/ui/Icons";

/** Desloca o bloco em velocidade própria no scroll (galeria editorial). Só a partir de 768px. */
function Lag({ amount, className = "", children }: { amount: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="equipe" className="bg-stone-2 py-sec">
      <div className="container-lux">
        <div className="mb-[clamp(3rem,6vw,5rem)] grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-x-20">
          <div>
            <SplitText text="Uma equipe inteira *dedicada a você.*" className="title" />
          </div>
          <Reveal>
            <p className="lead">Especialistas, técnicos e atendimento trabalhando juntos, em um ambiente pensado para que você se sinta acolhido desde a chegada.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 items-start gap-5 md:grid-cols-12 md:gap-x-[clamp(1rem,2vw,1.8rem)] md:gap-y-[clamp(2rem,5vw,4.5rem)]">
          <Lag amount={0} className="col-span-2 md:col-span-7">
            <Photo
              src="/img/equipe-2.jpg"
              alt="Equipe completa da Encorpe reunida na recepção, com o logotipo da clínica ao fundo"
              parallax={0.7}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="aspect-[3/2]"
            />
          </Lag>
          <Lag amount={60} className="col-span-2 md:col-span-5 md:mt-[22%]">
            <Photo
              src="/img/equipe-1.jpg"
              alt="Equipe clínica da Encorpe com uniformes cirúrgicos, ao lado do Dr. Ricardo e do Dr. Rodrigo"
              parallax={1.1}
              frame="left"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5]"
            />
          </Lag>
          <Lag amount={30} className="md:col-span-5 md:-mt-[14%]">
            <Photo
              src="/img/equipe-3.jpg"
              alt="Equipe de atendimento da Encorpe sorrindo no corredor da clínica"
              parallax={0.9}
              sizes="(min-width: 768px) 40vw, 50vw"
              className="aspect-[3/4] md:aspect-[3/2]"
            />
          </Lag>
          <Lag amount={-40} className="md:col-span-6 md:mt-[4%]">
            <Photo
              src="/img/equipe-4.jpg"
              alt="Equipe da Encorpe na recepção, com painel de madeira e o nome da clínica"
              parallax={1.2}
              sizes="(min-width: 768px) 48vw, 50vw"
              className="aspect-[3/4] md:aspect-[3/2]"
            />
          </Lag>
          <Reveal className="col-span-2 self-center md:col-span-4">
            <p className="text-ink-soft">
              Cada pessoa da equipe participa da sua experiência: do primeiro atendimento ao último retorno. É esse cuidado em conjunto que faz a diferença na sua
              tranquilidade.
            </p>
          </Reveal>
          {/* CONFIRMAR COM CLIENTE: fotos da sala de procedimento e do consultório */}
          <Lag amount={20} className="col-span-2 md:col-span-4">
            <Photo className="aspect-video md:aspect-[4/3]">
              <Placeholder caption="Sala de procedimento" />
            </Photo>
          </Lag>
          <Lag amount={-20} className="col-span-2 md:col-span-4 md:mt-[14%]">
            <Photo frame="left" className="aspect-video md:aspect-[4/3]">
              <Placeholder caption="Consultório e tricoscopia" icon={<LensIcon />} />
            </Photo>
          </Lag>
        </div>
      </div>
    </section>
  );
}
