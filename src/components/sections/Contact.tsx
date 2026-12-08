import { mapsEmbedUrl, site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import Photo from "@/components/ui/Photo";

const ico = {
  pin: (
    <>
      <path d="M24 44 C24 44 9 29 9 19 C9 10.7 15.7 4 24 4 C32.3 4 39 10.7 39 19 C39 29 24 44 24 44 Z" />
      <circle cx="24" cy="19" r="5.5" />
    </>
  ),
  wa: (
    <>
      <path d="M24 5 C13.5 5 5 13.3 5 23.6 C5 27.1 6 30.4 7.8 33.2 L5.5 42.5 L15 40.3 C17.7 41.8 20.8 42.6 24 42.6 C34.5 42.6 43 34.3 43 24 C43 13.3 34.5 5 24 5 Z" />
      <path d="M17.5 16.5 C17.5 22.5 25 31 31.5 31 L33.5 27.6 L29 25.6 L27.2 27.4 C24.5 26 22 23.5 20.6 20.8 L22.4 19 L20.4 14.5 Z" />
    </>
  ),
  ig: (
    <>
      <rect x="6" y="6" width="36" height="36" rx="10" />
      <circle cx="24" cy="24" r="8.5" />
      <circle cx="34.5" cy="13.5" r="1.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="M24 12 V24 L32 29" />
    </>
  ),
};

export default function Contact() {
  const { address } = site;
  const items = [
    {
      k: "Endereço",
      icon: ico.pin,
      v: (
        <address className="not-italic">
          {address.street}, {address.district}
          <br />
          {address.city}, {address.state}, CEP {address.zip}
          <small className="mt-1 block text-[0.86rem] text-ink-soft">{address.reference}</small>
        </address>
      ),
    },
    {
      k: "WhatsApp",
      icon: ico.wa,
      v: (
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ouro-ink">
          {site.contact.whatsappDisplay}
        </a>
      ),
    },
    {
      k: "Instagram",
      icon: ico.ig,
      v: (
        <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ouro-ink">
          {site.links.instagramHandle}
        </a>
      ),
    },
    // CONFIRMAR COM CLIENTE: horário de atendimento (src/config/site.ts)
    { k: "Atendimento", icon: ico.clock, v: <p>{site.hours}</p> },
  ];

  return (
    <section id="contato" className="bg-stone-2 py-sec">
      <div className="container-lux grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-x-16">
        <div>
          <SplitText text="Venha nos *conhecer.*" className="title title-md" />
          <ul className="mt-10">
            {items.map((it) => (
              <Reveal as="li" key={it.k} className="grid grid-cols-[44px_1fr] items-start gap-4 border-b border-ouro-ink/20 py-6 first:border-t">
                <svg viewBox="0 0 48 48" className="ico-ink mt-1 h-[26px] w-[26px]" aria-hidden>
                  {it.icon}
                </svg>
                <div>
                  <span className="mb-1 block text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-ouro-ink">{it.k}</span>
                  <div className="text-base text-ink">{it.v}</div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-[.8fr_1.2fr] sm:gap-6">
          <Photo
            src="/img/fachada.webp"
            alt="Fachada da Encorpe Estética Capilar, com o letreiro na parede de mármore claro, na Rua Siqueira Campos"
            objectPosition="50% 38%"
            frame="left"
            parallax={0.6}
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 38vw, 100vw"
            className="aspect-[4/5] w-full sm:aspect-[3/4.8]"
          />
          <Photo frame="right" className="aspect-square w-full sm:aspect-auto sm:h-full">
            <iframe
              title={`Mapa: ${site.name}, ${address.street}, ${address.district}, ${address.city}, ${address.state}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 bg-pedra-3 [filter:grayscale(1)_sepia(.1)_contrast(1.03)_brightness(1.02)]"
            />
          </Photo>
        </div>
      </div>
    </section>
  );
}
