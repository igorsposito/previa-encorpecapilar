"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { finishIntro } from "@/lib/intro";
import { EASE, EASE_IO, PRELOADER_MS } from "@/lib/motion";

/** Fundo preto, logo surgindo com brilho dourado e uma linha dourada carregando. Máx. ~1,8s. */
export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo(0, 0);
    window.__lenis?.stop();
    const t = setTimeout(
      () => {
        setShow(false);
        window.__lenis?.start();
        finishIntro();
      },
      reduced ? 200 : PRELOADER_MS,
    );
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[100] grid place-items-center bg-preto"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="grid w-[min(320px,64vw)] justify-items-center gap-9">
            <motion.div
              className="relative w-full"
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              <Image src="/img/logo-encorpe.webp" alt="" width={900} height={340} priority className="h-auto w-full" />
              <span className="logo-shine" />
            </motion.div>
            <div className="h-px w-full overflow-hidden bg-ouro/15">
              <motion.span
                className="block h-full origin-left [background:var(--ouro-linha)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: EASE_IO, delay: 0.15 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
