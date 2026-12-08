/** Gradientes dourados compartilhados pelos SVGs. Não usar display:none, senão os gradientes somem. */
export default function GoldDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <defs>
        <linearGradient id="g-ouro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7A5A24" />
          <stop offset=".2" stopColor="#B8893B" />
          <stop offset=".38" stopColor="#E9CF8C" />
          <stop offset=".5" stopColor="#FFF4CC" />
          <stop offset=".62" stopColor="#D4AF6A" />
          <stop offset=".8" stopColor="#9C7432" />
          <stop offset="1" stopColor="#E6C67F" />
        </linearGradient>
        {/* para ícones (viewBox 0 0 48 48): funciona até em traços retos */}
        <linearGradient id="g-ico" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#9C7432" />
          <stop offset=".3" stopColor="#E9CF8C" />
          <stop offset=".48" stopColor="#FFF4CC" />
          <stop offset=".68" stopColor="#D4AF6A" />
          <stop offset="1" stopColor="#9C7432" />
        </linearGradient>
        <linearGradient id="g-ico-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#5a4119" />
          <stop offset=".45" stopColor="#a98040" />
          <stop offset="1" stopColor="#6e4f1e" />
        </linearGradient>
      </defs>
    </svg>
  );
}
