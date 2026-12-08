"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { useIntroDone } from "@/lib/intro";
import { EASE } from "@/lib/motion";
import { waLink } from "@/lib/whatsapp";
import SplitText from "@/components/ui/SplitText";
import Button from "@/components/ui/Button";

export default function Hero() {
  const play = useIntroDone();
  const reduced = useReducedMotionSafe();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: reduced ? { duration: 0.4 } : { duration: 1.2, ease: EASE, delay },
  });

  return (
    <section id="inicio" aria-label="Apresentação" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-preto text-ivory desk:justify-center">
      {/* Foto dos doutores com Ken Burns lento e degradê para leitura */}
      <div className="relative -z-[2] h-[62svh] min-h-[360px] overflow-hidden md:h-[66svh] desk:absolute desk:inset-y-0 desk:left-[34%] desk:right-0 desk:h-auto min-[1440px]:left-[38%]">
        <Image
          src="/img/hero-ricardo-rodrigo.jpg"
          alt="Dr. Rodrigo Garcia e Dr. Ricardo Ruas, da Encorpe Capilar, lado a lado na recepção da clínica"
          fill
          priority
          quality={85}
          sizes="(min-width: 1200px) 66vw, 100vw"
          className="kenburns object-cover object-[54%_22%] [filter:saturate(1.02)_sepia(.1)_contrast(1.04)_brightness(.92)] desk:object-[62%_24%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,9,.55)_0%,rgba(11,10,9,0)_28%,rgba(11,10,9,0)_55%,rgba(11,10,9,.85)_86%,#0B0A09_100%)] desk:bg-[linear-gradient(90deg,#0B0A09_0%,rgba(11,10,9,.85)_9%,rgba(11,10,9,.3)_26%,rgba(11,10,9,0)_44%),linear-gradient(180deg,rgba(11,10,9,.6)_0%,rgba(11,10,9,0)_22%,rgba(11,10,9,0)_70%,rgba(11,10,9,.9)_100%)]"
        />
      </div>


      <div className="container-lux relative z-[2] -mt-[16svh] pb-14 md:-mt-[20svh] desk:mt-0 desk:pb-28 desk:pt-[calc(84px+2rem)]">
        <SplitText
          as="h1"
          mode="chars"
          trigger="mount"
          play={play}
          delay={0.15}
          text={"Recupere mais que cabelo.\nRecupere a sua *confiança.*"}
          className="mb-6 mt-6 max-w-[11.5em] font-title text-[clamp(2.45rem,1.3rem+4.6vw,6.1rem)] font-extralight leading-[1.02] tracking-[-0.03em] desk:max-w-[9.6em]"
        />
        <motion.p className="lead max-w-[30em] text-ivory/80" {...fade(1)}>
          Cuidado capilar com avaliação individual, técnica precisa e acompanhamento próximo, em Vitória da Conquista.
        </motion.p>
        <motion.div className="mt-9 flex flex-wrap gap-x-4 gap-y-3.5" {...fade(1.15)}>
          <Button href={waLink()} arrow>
            Agendar minha avaliação
          </Button>
          <Button href="#clinica" variant="line">
            Conhecer a clínica
          </Button>
        </motion.div>
      </div>

      <motion.div className="absolute inset-x-0 bottom-9 z-[2] hidden desk:block" {...fade(1.3)}>
        <div className="container-lux flex items-end justify-between">
          <ul className="flex gap-10">
            {["Avaliação individual", "Técnica FUE", "Acompanhamento próximo"].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.24em] text-ivory/60">
                <span aria-hidden className="h-[5px] w-[5px] rotate-45 [background:var(--ouro-grad)]" />
                {f}
              </li>
            ))}
          </ul>
          <a href="#clinica" aria-label="Rolar para a próxima seção" className="grid justify-items-center gap-3.5 text-[0.62rem] uppercase tracking-[0.32em] text-ivory/55">
            <span>Role</span>
            <span className="scroll-drop relative h-16 w-px overflow-hidden bg-ouro/20" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
