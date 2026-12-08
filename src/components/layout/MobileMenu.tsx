"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { nav, site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import { EASE, EASE_IO } from "@/lib/motion";
import Button from "@/components/ui/Button";

/** Menu mobile em tela cheia: fundo preto, links grandes em Jost entrando em cascata. */
export default function MobileMenu({ onClose }: { onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const t = setTimeout(() => first.current?.focus({ preventScroll: true }), 400);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 });
      else el.scrollIntoView();
    }, 380);
  };

  return (
    <motion.div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-preto px-[var(--gutter)] pb-8 pt-[calc(84px+2rem)] text-ivory"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.7, ease: EASE_IO } }}
      transition={{ duration: 0.9, ease: EASE_IO }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_90%_0%,rgba(184,137,59,.14),transparent_70%)]" />
      <ul className="relative my-auto grid gap-1">
        {nav.map((n, i) => (
          <motion.li
            key={n.href}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
          >
            <a
              ref={i === 0 ? first : undefined}
              href={n.href}
              onClick={(e) => go(e, n.href)}
              className="flex items-baseline gap-4 font-title text-[clamp(2.1rem,8.5vw,3.6rem)] font-extralight leading-[1.18] tracking-[-0.02em] transition-colors hover:text-ouro-claro"
            >
              <small className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-ouro">{String(i + 1).padStart(2, "0")}</small>
              {n.label}
            </a>
          </motion.li>
        ))}
      </ul>
      <motion.div
        className="relative mt-10 grid gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
      >
        <span className="rule opacity-50" />
        <Image src="/img/logo-encorpe.webp" alt="Encorpe Estética Capilar" width={900} height={340} className="h-auto w-[120px] opacity-90" />
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/70">
          <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ouro-claro">
            {site.links.instagramHandle}
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ouro-claro">
            {site.contact.whatsappDisplay}
          </a>
        </div>
        <div>
          <Button href={waLink()} magnetic={false}>
            Agendar avaliação
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
