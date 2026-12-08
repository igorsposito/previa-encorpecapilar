import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Photo from "@/components/ui/Photo";
import Placeholder from "@/components/ui/Placeholder";
import { LensIcon } from "@/components/ui/Icons";

/** Fotos da equipe, todas 3:2: exibidas inteiras, sem corte nem parallax. */
const photos = [
  { src: "/img/equipe-2.jpg", alt: "Equipe completa da Encorpe reunida na recepção, com o logotipo da clínica ao fundo" },
  { src: "/img/equipe-1.jpg", alt: "Equipe clínica da Encorpe com uniformes cirúrgicos, ao lado do Dr. Ricardo e do Dr. Rodrigo" },
  { src: "/img/equipe-3.jpg", alt: "Equipe de atendimento da Encorpe sorrindo no corredor da clínica" },
  { src: "/img/equipe-4.jpg", alt: "Equipe da Encorpe na recepção, com painel de madeira e o nome da clínica" },
];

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

        <div className="grid gap-[clamp(1.25rem,2.4vw,2rem)] md:grid-cols-2">
          {photos.map((p) => (
            <Photo key={p.src} src={p.src} alt={p.alt} parallax={0} frame="none" sizes="(min-width: 768px) 46vw, 100vw" className="group aspect-[3/2] w-full" />
          ))}
        </div>

        <Reveal className="mx-auto mt-[clamp(3rem,6vw,5rem)] max-w-[38em] text-center">
          <p className="text-ink-soft">
            Cada pessoa da equipe participa da sua experiência: do primeiro atendimento ao último retorno. É esse cuidado em conjunto que faz a diferença na sua
            tranquilidade.
          </p>
        </Reveal>

        {/* CONFIRMAR COM CLIENTE: fotos da sala de procedimento e do consultório */}
        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-[clamp(1.25rem,2.4vw,2rem)] md:grid-cols-2">
          <Photo frame="none" className="aspect-[3/2] w-full">
            <Placeholder caption="Sala de procedimento" />
          </Photo>
          <Photo frame="none" className="aspect-[3/2] w-full">
            <Placeholder caption="Consultório e tricoscopia" icon={<LensIcon />} />
          </Photo>
        </div>
      </div>
    </section>
  );
}
