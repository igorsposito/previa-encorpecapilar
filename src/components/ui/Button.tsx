import Magnetic from "./Magnetic";
import { Arrow } from "./Icons";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "line";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  icon?: React.ReactNode;
  magnetic?: boolean;
  className?: string;
  external?: boolean;
};

/** Botão primário (ouro metalizado com reflexo) ou secundário (borda dourada). */
export default function Button({ href, children, variant = "gold", size = "md", arrow, icon, magnetic = true, className = "", external }: Props) {
  const isExternal = external ?? href.startsWith("http");
  const cls = `btn ${variant === "gold" ? "btn-gold" : "btn-line gold-border"} ${size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : ""} ${className}`;
  const el = (
    <a href={href} className={cls} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {icon}
      <span className={variant === "line" ? "btn-txt" : ""}>{children}</span>
      {arrow && <Arrow className="arrow" />}
    </a>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
