import { site, fullAddress } from "@/config/site";

/** JSON-LD MedicalClinic para SEO local. */
export function clinicSchema() {
  const { address } = site;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${site.url}/#clinica`,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image.jpg`,
    logo: `${site.url}/img/logo-encorpe.webp`,
    telephone: `+${site.contact.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.district}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: address.geo.lat, longitude: address.geo.lng },
    sameAs: [site.links.instagram],
    areaServed: { "@type": "City", name: address.city },
    availableService: [
      { "@type": "MedicalProcedure", name: "Transplante capilar FUE" },
      { "@type": "MedicalTherapy", name: "Tricologia: diagnóstico e tratamento da queda de cabelo" },
      { "@type": "MedicalProcedure", name: "Avaliação capilar individual" },
    ],
    employee: [
      { "@type": "Person", name: "Ricardo Alves Ruas Mota", jobTitle: "Fundador" },
      { "@type": "Physician", name: "Rodrigo Garcia Simões Milnyczul Jorge", identifier: site.technicalLead.crm },
    ],
    disambiguatingDescription: fullAddress,
  };
}
