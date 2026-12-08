import type { IconName } from "@/data/content";

/** Ícones de traço fino dourado, desenhados sob medida (viewBox 48). */
export function TreatmentIcon({ name, className = "" }: { name: IconName; className?: string }) {
  const common = { viewBox: "0 0 48 48", className: `ico ${className}`, "aria-hidden": true } as const;
  if (name === "fue")
    return (
      <svg {...common}>
        <path className="draw" pathLength={100} d="M5 38 Q24 29 43 38" />
        <path className="draw" pathLength={100} d="M15 34.5 C14 26 16 18 21 10" />
        <path className="draw" pathLength={100} d="M23.5 32.5 C23.5 23 25.5 14 31 6" />
        <path className="draw" pathLength={100} d="M32 34 C33 26 35.5 20 41 14" />
        <ellipse className="fill" cx="15" cy="35.5" rx="1.5" ry="2.1" />
        <ellipse className="fill" cx="23.5" cy="33.5" rx="1.5" ry="2.1" />
        <ellipse className="fill" cx="32" cy="35" rx="1.5" ry="2.1" />
      </svg>
    );
  if (name === "trico")
    return (
      <svg {...common}>
        <circle className="draw" pathLength={100} cx="20" cy="20" r="13" />
        <path className="draw" pathLength={100} d="M29.5 29.5 L42 42" />
        <path className="draw" pathLength={100} d="M15 29 C15 22 16.5 16 21.5 11" />
        <path className="draw" pathLength={100} d="M21.5 29.5 C21.5 23.5 23.5 18.5 28 15" />
        <ellipse className="fill" cx="15" cy="29.5" rx="1.2" ry="1.7" />
        <ellipse className="fill" cx="21.5" cy="30" rx="1.2" ry="1.7" />
      </svg>
    );
  if (name === "barba")
    return (
      <svg {...common}>
        <path className="draw" pathLength={100} d="M10 18 C10 32 16 41 24 41 C32 41 38 32 38 18" />
        <path className="draw" pathLength={100} d="M17 30 Q24 27 31 30" />
      </svg>
    );
  return (
    <svg {...common}>
      <path className="draw" pathLength={100} d="M29 43 V36.5 C35 35.5 37.5 32 37.5 27.5 L41 25.5 L37.8 20.5 C37.8 11.5 31.5 5.5 23.5 5.5 C14.5 5.5 8.5 12.5 8.5 21 C8.5 27 11.5 31 14.5 34 V43" />
      <circle className="draw" pathLength={100} cx="21.5" cy="17" r="6.5" />
      <circle className="fill" cx="21.5" cy="17" r="1.2" />
    </svg>
  );
}

export function ImageIcon() {
  return (
    <svg viewBox="0 0 48 48" className="ico" aria-hidden>
      <rect x="6" y="10" width="36" height="28" rx="1" />
      <circle cx="17" cy="20" r="3" />
      <path d="M6 34 L18 24 L26 31 L32 26 L42 34" />
    </svg>
  );
}

export function LensIcon() {
  return (
    <svg viewBox="0 0 48 48" className="ico" aria-hidden>
      <circle cx="20" cy="20" r="13" />
      <path d="M29.5 29.5 L42 42" />
      <path d="M15 29 C15 22 16.5 16 21.5 11" />
      <path d="M21.5 29.5 C21.5 23.5 23.5 18.5 28 15" />
    </svg>
  );
}

export function Arrow({ className = "", left = false }: { className?: string; left?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} className={className} aria-hidden>
      {left ? <path d="M20 12H5M11 6l-6 6 6 6" /> : <path d="M4 12h15M13 6l6 6-6 6" />}
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      <path d="M10 0C10.8 6.2 13.8 9.2 20 10C13.8 10.8 10.8 13.8 10 20C9.2 13.8 6.2 10.8 0 10C6.2 9.2 9.2 6.2 10 0Z" fill="url(#g-ouro)" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1C2.7 9.8 2.7 10.2 2.7 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm6.2-8.3a1.1 1.1 0 1 1-2.3 0 1.1 1.1 0 0 1 2.3 0Z" />
    </svg>
  );
}

/** Aspas desenhadas em SVG fino (sem fonte serifada). */
export function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden>
      <path
        d="M30 6 C14 10 4 22 4 38 C4 48 10 54 18 54 C26 54 31 48 31 41 C31 34 26 29 19 29 C16 29 14 30 12 31 C13 21 20 14 31 10 Z M74 6 C58 10 48 22 48 38 C48 48 54 54 62 54 C70 54 75 48 75 41 C75 34 70 29 63 29 C60 29 58 30 56 31 C57 21 64 14 75 10 Z"
        fill="none"
        stroke="url(#g-ouro)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
