import { waLink } from "@/lib/whatsapp";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function FinalCTA() {
  return (
    <section id="agendar" className="bg-night overflow-hidden py-sec text-center">
      <div className="container-lux relative grid justify-items-center">
        <SplitText
          text="Sua nova fase começa com uma *avaliação.*"
          className="title mx-auto max-w-[11em] !text-[clamp(2.5rem,1.4rem+4.4vw,5.6rem)]"
        />
        <Reveal className="mt-7">
          <p className="lead mx-auto">Converse com a nossa equipe pelo WhatsApp e escolha o melhor horário para conhecer a Encorpe.</p>
        </Reveal>
        <Reveal className="mt-11">
          <Button href={waLink()} size="lg" icon={<WhatsAppIcon className="!h-5 !w-5" />}>
            Falar no WhatsApp
          </Button>
        </Reveal>
        <Reveal className="mt-6">
          <p className="text-[0.76rem] uppercase tracking-[0.18em] text-ivory/70">Atendimento com hora marcada</p>
        </Reveal>
      </div>
    </section>
  );
}
