"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { EASE, EASE_IO } from "@/lib/motion";

type Props = {
  src?: string;
  alt?: string;
  /** "arch" = topo em arco (portal); "rounded" = cantos discretos */
  shape?: "arch" | "rounded";
  /** proporção/tamanho, ex.: "aspect-[4/5]" */
  className?: string;
  objectPosition?: string;
  sizes?: string;
  /** intensidade do parallax interno */
  parallax?: number;
  frame?: "right" | "left" | "none";
  priority?: boolean;
  /** conteúdo no lugar da foto (placeholder, iframe, slider) */
  children?: React.ReactNode;
};

/**
 * Foto com moldura dourada fina deslocada, reveal por máscara (clip-path)
 * ao entrar na tela e parallax suave.
 */
export default function Photo({
  src,
  alt = "",
  shape = "rounded",
  className = "",
  objectPosition = "50% 50%",
  sizes = "(min-width: 768px) 50vw, 100vw",
  parallax = 1,
  frame = "right",
  priority,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-6 * parallax}%`, `${6 * parallax}%`]);
  const radius = shape === "arch" ? "arch" : "rounded-[10px]";

  return (
    <div
      ref={ref}
      className={`relative isolate ${radius} ${frame !== "none" ? "photo-frame" : ""} ${frame === "left" ? "frame-left" : ""} ${className}`}
    >
      <motion.div
        className="relative h-full overflow-hidden rounded-[inherit] bg-preto-3"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={reduced ? { duration: 0.01 } : { duration: 1.6, ease: EASE_IO }}
      >
        {src ? (
          <motion.div className={`absolute inset-x-0 ${parallax ? "-inset-y-[9%]" : "inset-y-0"}`} style={reduced || !parallax ? undefined : { y }}>
            <motion.div
              className="relative h-full w-full"
              initial={{ scale: 1.25 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 2, ease: EASE, delay: 0.2 }}
            >
              <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo-img object-cover" style={{ objectPosition, transformOrigin: parallax ? undefined : "50% 100%" }} />
            </motion.div>
          </motion.div>
        ) : (
          children
        )}
      </motion.div>
    </div>
  );
}
