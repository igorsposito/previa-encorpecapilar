"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/reduced";
import { EASE } from "@/lib/motion";

type Props = {
  /** Palavras entre *asteriscos* ganham o dourado metalizado. "\n" quebra a linha. */
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  stagger?: number;
  /** "words": palavra a palavra (padrão). "chars": letra a letra (hero). */
  mode?: "words" | "chars";
  /** "view" anima ao entrar na tela; "mount" anima quando play = true. */
  trigger?: "view" | "mount";
  play?: boolean;
};

/** Reveal de texto: fade + subida + leve blur, palavra a palavra ou letra a letra. */
export default function SplitText({ text, className, as = "h2", delay = 0, stagger, mode = "words", trigger = "view", play = true }: Props) {
  const reduced = useReducedMotionSafe();
  const Tag = motion[as];
  const st = stagger ?? (mode === "chars" ? 0.022 : 0.06);
  let idx = 0;

  const variants = {
    hidden: { opacity: 0, y: mode === "chars" ? "0.6em" : 34, filter: "blur(8px)" },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      // com "reduzir movimento": tudo junto, num fade rápido
      transition: reduced ? { duration: 0.4 } : { duration: 1.3, ease: EASE, delay: delay + i * st },
    }),
  };
  const anim =
    trigger === "mount"
      ? { initial: "hidden", animate: play ? "show" : "hidden" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  const lines = text.split("\n");
  let inAccent = false;
  const isAccent = (raw: string) => {
    const opens = raw.startsWith("*");
    const closes = raw.slice(opens ? 1 : 0).includes("*");
    const accent = inAccent || opens;
    if (opens) inAccent = true;
    if (closes) inAccent = false;
    return accent;
  };

  return (
    <Tag className={className} {...anim}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <Fragment key={li}>
            <span className="block">
              {words.map((raw, wi) => {
                const accent = isAccent(raw);
                const word = raw.replace(/\*/g, "");
                const space = wi < words.length - 1 ? " " : "";
                if (mode === "chars" && !accent) {
                  return (
                    <Fragment key={wi}>
                      <span className="inline-block whitespace-nowrap">
                        {word.split("").map((c, ci) => (
                          <motion.span key={ci} className="inline-block will-change-transform" variants={variants} custom={idx++}>
                            {c}
                          </motion.span>
                        ))}
                      </span>
                      {space}
                    </Fragment>
                  );
                }
                // destaque dourado: anima a palavra inteira (o gradiente fica contínuo)
                const i = accent && mode === "chars" ? idx + 6 : idx++;
                return (
                  <Fragment key={wi}>
                    <motion.span
                      className={`inline-block will-change-transform ${accent ? "hl" : ""}`}
                      variants={variants}
                      custom={i}
                    >
                      {word}
                    </motion.span>
                    {space}
                  </Fragment>
                );
              })}
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}
