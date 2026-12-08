import { ImageIcon } from "./Icons";

/** Placeholder elegante para imagens que a clínica ainda vai enviar. */
export default function Placeholder({ caption, icon, warm, className = "" }: { caption: string; icon?: React.ReactNode; warm?: boolean; className?: string }) {
  return (
    <div className={`ph-img ${warm ? "warm" : ""} ${className}`} role="img" aria-label={`Imagem da clínica: ${caption}`}>
      {icon ?? <ImageIcon />}
      <span className="ph-k">Imagem da clínica</span>
      <span className="ph-v">{caption}</span>
    </div>
  );
}
