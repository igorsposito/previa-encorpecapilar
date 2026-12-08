import type { Metadata, Viewport } from "next";
import { Jost, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/config/site";
import { clinicSchema } from "@/lib/schema";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import GoldDefs from "@/components/ui/GoldDefs";
import MotionProvider from "@/components/layout/MotionProvider";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-jost",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const title = "Encorpe Capilar | Transplante Capilar FUE em Vitória da Conquista, BA";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Encorpe Capilar" },
  description: site.description,
  applicationName: site.name,
  keywords: ["transplante capilar Vitória da Conquista", "transplante FUE", "tricologia", "queda de cabelo", "Encorpe Capilar"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title,
    description: "Cuidado capilar com avaliação individual, técnica precisa e acompanhamento próximo, em Vitória da Conquista.",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0A09",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jost.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-preto focus:px-5 focus:py-3 focus:text-ouro-claro"
        >
          Pular para o conteúdo
        </a>
        <GoldDefs />
        <SmoothScroll />
        <Preloader />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema()) }} />
      </body>
    </html>
  );
}
