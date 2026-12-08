"use client";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Botão flutuante dourado com pulso suave e tooltip. Aparece depois do hero. */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const on = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agende sua avaliação pelo WhatsApp"
      className={`pulse-ring group fixed bottom-[clamp(1rem,2.5vw,2rem)] right-[clamp(1rem,2.5vw,2rem)] z-[45] grid h-[62px] w-[62px] place-items-center rounded-full text-preto shadow-[0_14px_36px_-10px_rgba(0,0,0,.55),0_8px_26px_-12px_rgba(233,207,140,.6),inset_0_1px_0_rgba(255,250,230,.6)] transition-[opacity,transform,background-position] duration-700 ease-lux [background:var(--ouro-grad)] [background-size:220%_auto] hover:[background-position:100%_50%] ${
        visible ? "opacity-100 hover:scale-105" : "pointer-events-none translate-y-5 scale-80 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="pointer-events-none absolute right-[calc(100%+14px)] top-1/2 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-[2px] bg-preto/90 px-4 py-2.5 text-[0.76rem] tracking-[0.04em] text-ivory opacity-0 shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        Agende sua avaliação
      </span>
    </a>
  );
}
