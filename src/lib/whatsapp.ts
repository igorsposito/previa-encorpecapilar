import { site } from "@/config/site";

export const DEFAULT_WA_MESSAGE = "Olá! Vim pelo site e gostaria de agendar uma avaliação.";

/** Link do WhatsApp com mensagem pré-preenchida. */
export function waLink(msg: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
}
