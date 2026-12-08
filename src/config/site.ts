/**
 * Todos os dados da clínica vivem aqui.
 * Itens marcados com "CONFIRMAR COM CLIENTE" são placeholders: confirme antes de publicar.
 */

/** Site da agência (assinatura no rodapé). */
export const AGENCY_URL = "https://agavelab.com.br";

export const site = {
  name: "Encorpe Capilar",
  legalName: "Encorpe Estética Capilar",
  description:
    "Encorpe Capilar: transplante capilar FUE e tricologia em Vitória da Conquista, BA. Avaliação individual, técnica precisa e acompanhamento próximo em cada etapa. Agende sua avaliação.",
  // CONFIRMAR COM CLIENTE: domínio final
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.encorpecapilar.com.br",

  founder: {
    name: "Dr. Ricardo Alves Ruas Mota",
    role: "Fundador · Biomédico",
    // CONFIRMAR COM CLIENTE: sigla e região do conselho (CRBM), informado apenas o número 3502
    registro: "Registro no Conselho de Biomedicina nº 3502",
    // CONFIRMAR COM CLIENTE: mini bio
    bio: "Fundador da Encorpe, construiu sua trajetória em Vitória da Conquista dedicado à estética capilar. Conduz a jornada de cada paciente com escuta atenta e olhar cuidadoso para a naturalidade.",
  },

  /** Responsável técnico exibido no rodapé (exigência do CFM). */
  technicalLead: {
    name: "Dr. Rodrigo Garcia Simões Milnyczul Jorge",
    role: "Médico · Responsável técnico",
    crm: "CRM-BA 25464",
    // CONFIRMAR COM CLIENTE: mini bio
    bio: "Responsável pela avaliação clínica, pelo diagnóstico e pelo acompanhamento médico dos pacientes, com segurança e clareza em todas as etapas do tratamento.",
  },

  contact: {
    whatsapp: "557788317440",
    whatsappDisplay: "(77) 8831-7440",
  },

  address: {
    street: "Rua Siqueira Campos, nº 411",
    district: "Recreio",
    city: "Vitória da Conquista",
    state: "BA",
    zip: "45020-800",
    country: "BR",
    reference: "Próximo à Praça Vitor Brito",
    geo: { lat: -14.8558, lng: -40.8358 },
  },

  // CONFIRMAR COM CLIENTE: horário de atendimento
  hours: "Segunda a sexta, com hora marcada",

  links: {
    instagram: "https://www.instagram.com/encorpecapilar/",
    instagramHandle: "@encorpecapilar",
  },

  /** CONFIRMAR COM CLIENTE: números exibidos na seção A Clínica */
  stats: [
    { value: 2000, prefix: "+", suffix: "", label: "Pacientes atendidos" },
    { value: 10, prefix: "", suffix: "", label: "Anos de experiência" },
    { value: 100, prefix: "", suffix: "%", label: "Avaliação individual" },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.city}, ${site.address.state}, CEP ${site.address.zip}`;

const mapsQuery = encodeURIComponent(`Rua Siqueira Campos, 411, Recreio, Vitória da Conquista, BA, ${site.address.zip}`);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export const nav = [
  { href: "#inicio", label: "Início" },
  { href: "#clinica", label: "A Clínica" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#resultados", label: "Resultados" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];
