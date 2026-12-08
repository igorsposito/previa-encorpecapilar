import Image from "next/image";
import { AGENCY_URL, nav, site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import Rule from "@/components/ui/Rule";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const h3 = "mb-5 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-ouro";
  const link = "text-[0.92rem] text-ivory/70 transition-colors hover:text-ouro-claro";
  return (
    <footer className="relative overflow-hidden bg-preto pt-[clamp(4.5rem,8vw,7rem)] text-ivory">
      <div className="container-lux">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 pb-14 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Image src="/img/logo-encorpe.webp" alt="Encorpe Estética Capilar" width={900} height={340} className="h-auto w-[170px]" />
            <p className="mt-6 max-w-[24em] text-[0.92rem] text-ivory/70">
              Transplante capilar FUE e tricologia em Vitória da Conquista. Avaliação individual e acompanhamento próximo em cada etapa.
            </p>
          </div>
          <div>
            <h3 className={h3}>Navegação</h3>
            <ul className="grid gap-2.5">
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={link}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 row-start-3 lg:col-span-1 lg:row-start-auto">
            <h3 className={h3}>Contato</h3>
            <div className="grid gap-3.5 text-[0.92rem] text-ivory/70">
              <address className="not-italic">
                {site.address.street}, {site.address.district}
                <br />
                {site.address.city}, {site.address.state}
                <br />
                CEP {site.address.zip}
              </address>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={link}>
                {site.contact.whatsappDisplay}
              </a>
            </div>
          </div>
          <div>
            <h3 className={h3}>Redes</h3>
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={link}>
              {site.links.instagramHandle}
            </a>
            <div className="mt-6 flex gap-3">
              {[
                { href: site.links.instagram, label: "Instagram da Encorpe Capilar", icon: <InstagramIcon className="h-[18px] w-[18px]" /> },
                { href: waLink(), label: "WhatsApp da Encorpe Capilar", icon: <WhatsAppIcon className="h-[18px] w-[18px]" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="gold-border grid h-[46px] w-[46px] place-items-center rounded-full text-ouro-claro transition-transform duration-500 hover:-translate-y-[3px]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Rule />

        <div className="grid gap-4 pb-9 pt-7 text-[0.8rem] text-ivory/55">
          <p className="text-ivory/70">
            Responsável Técnico: {site.technicalLead.name} | {site.technicalLead.crm}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pr-[76px]">
            <p>
              © {year} {site.name}. Todos os direitos reservados.
            </p>
            <a
              href={AGENCY_URL}
              target="_blank"
              rel="noopener"
              aria-label="Desenvolvido por Agave Lab"
              className="inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em] text-ivory/50 opacity-70 transition-[opacity,filter] duration-500 hover:opacity-100 hover:drop-shadow-[0_0_8px_rgba(233,207,140,.45)]"
            >
              <span>Desenvolvido por</span>
              <Image src="/img/logo-agave.png" alt="Agave Lab" width={490} height={126} className="h-5 w-auto" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
