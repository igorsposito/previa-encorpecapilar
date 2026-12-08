"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { nav } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import { useIntroDone } from "@/lib/intro";
import { EASE } from "@/lib/motion";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

/** Header fixo: transparente no topo, vidro escuro no scroll, some ao descer e volta ao subir. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const lastY = useRef(0);
  const intro = useIntroDone();
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > lastY.current + 4 && y > 520) setHidden(true);
      else if (y < lastY.current - 4 || y < 520) setHidden(false);
      lastY.current = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // link ativo conforme a seção visível
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else if (intro) window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, intro]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 text-ivory"
        initial={{ opacity: 0, y: -24 }}
        animate={intro || reduced ? { opacity: 1, y: hidden && !open ? "-100%" : "0%" } : undefined}
        transition={{ duration: hidden ? 0.7 : 1.1, ease: EASE }}
      >
        {/* vidro escuro */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-preto/85 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-700 ${scrolled ? "opacity-100" : "opacity-0"}`}
        />
        <div aria-hidden className={`absolute inset-x-0 bottom-0 h-px transition-opacity duration-700 [background:var(--ouro-linha)] ${scrolled ? "opacity-35" : "opacity-0"}`} />

        <div className={`container-lux flex items-center justify-between gap-8 transition-[height] duration-700 ${scrolled ? "h-[72px]" : "h-[84px]"}`}>
          <a href="#inicio" aria-label="Encorpe Capilar, voltar ao início" className="block shrink-0">
            <Image
              src="/img/logo-encorpe.webp"
              alt="Encorpe Estética Capilar"
              width={900}
              height={340}
              priority
              className={`w-auto transition-[height] duration-700 ${scrolled ? "h-9" : "h-10"}`}
            />
          </a>

          <nav aria-label="Principal" className="hidden desk:block">
            <ul className="flex gap-[clamp(1.1rem,1.9vw,2.2rem)]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={active === n.href ? "true" : undefined}
                    className={`link-gold inline-block py-1.5 text-[0.74rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 hover:text-ouro-claro ${
                      active === n.href ? "text-ouro-claro" : "text-ivory/80"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden desk:block">
            <Button href={waLink()} size="sm">
              Agendar avaliação
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative z-[60] grid h-12 w-12 place-items-center desk:hidden"
          >
            <span
              aria-hidden
              className={`absolute left-3 right-3 h-px bg-ouro-claro transition-transform duration-500 ease-lux ${open ? "rotate-45" : "-translate-y-[5px]"}`}
            />
            <span
              aria-hidden
              className={`absolute right-3 h-px bg-ouro-claro transition-all duration-500 ease-lux ${open ? "left-3 -rotate-45" : "left-5 translate-y-[5px]"}`}
            />
          </button>
        </div>
      </motion.header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
