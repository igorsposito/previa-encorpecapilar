import { Star } from "@/components/ui/Icons";

const ITEMS = ["Transplante FUE", "Tricologia", "Avaliação individual", "Naturalidade", "Acompanhamento"];

/** Faixa preta com texto dourado em loop infinito. */
export default function Marquee() {
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <span
          key={t}
          className="flex items-center gap-[clamp(1.4rem,3vw,2.6rem)] whitespace-nowrap pr-[clamp(1.4rem,3vw,2.6rem)] font-title text-[clamp(1.6rem,1rem+2.4vw,3.1rem)] font-extralight tracking-[-0.01em]"
        >
          <span className="hl !font-light">{t}</span>
          <Star className="w-[clamp(14px,1.6vw,20px)] shrink-0" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee relative overflow-hidden border-y border-ouro/15 bg-preto py-[clamp(1.4rem,3vw,2.2rem)]">
      <p className="sr-only">{ITEMS.join(", ")}</p>
      <div className="marquee-track" aria-hidden>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
