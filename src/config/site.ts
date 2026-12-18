/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ---------------------------------------------------------------
 * Todas as informações institucionais e de contato ficam aqui.
 * Campos com `null` ainda NÃO foram confirmados pela profissional:
 * o site oculta ou sinaliza automaticamente o que estiver vazio,
 * e nada é publicado nos dados estruturados (Schema.org) sem valor real.
 *
 * Para publicar, preencha os campos e defina NEXT_PUBLIC_SITE_URL.
 */

export type WeekHours = {
  /** Ex.: "Segunda a sexta" */
  days: string;
  /** Ex.: "08h às 18h" */
  hours: string;
  /** Dias no formato Schema.org, ex.: ["Monday", "Tuesday"] */
  schemaDays?: string[];
  opens?: string; // "08:00"
  closes?: string; // "18:00"
};

export type Address = {
  street: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  mapsUrl?: string;
};

export const siteConfig = {
  name: "Fernanda Montenegro",
  brand: "Fernanda Montenegro Odontologia",
  tagline: "Odontologia estética e reabilitadora",
  description:
    "Consultório odontológico de Fernanda Montenegro: odontologia estética, clareamento, reabilitação oral, implantes, facetas e próteses com planejamento individualizado e atendimento atento a cada detalhe.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "pt-BR",

  /** Registro profissional (CRO). Obrigatório em peças de divulgação odontológica. */
  professional: {
    title: null as string | null, // ex.: "Cirurgiã-dentista"
    cro: null as string | null, // ex.: "CRO-SP 00000"
    technicalLead: null as string | null, // responsável técnico, se clínica
  },

  contact: {
    /** Somente dígitos com DDI, ex.: "5511999999999" */
    whatsapp: null as string | null,
    whatsappMessage:
      "Olá! Gostaria de agendar uma consulta de avaliação com Fernanda Montenegro.",
    /** Formato de exibição, ex.: "(11) 3333-3333" */
    phone: null as string | null,
    email: null as string | null,
  },

  address: null as Address | null,

  hours: [] as WeekHours[],

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    linkedin: null as string | null,
    youtube: null as string | null,
  },
};

export type SiteConfig = typeof siteConfig;

/* ---------------------------------------------------------------
 * Helpers — use sempre estes, nunca leia os campos diretamente
 * em componentes de CTA, para manter o comportamento de fallback.
 * ------------------------------------------------------------- */

export function getWhatsappHref(): string | null {
  const { whatsapp, whatsappMessage } = siteConfig.contact;
  if (!whatsapp) return null;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
}

export function getPhoneHref(): string | null {
  const { phone } = siteConfig.contact;
  return phone ? `tel:+55${phone.replace(/\D/g, "")}` : null;
}

export function getEmailHref(): string | null {
  const { email } = siteConfig.contact;
  return email ? `mailto:${email}` : null;
}

/** Destino principal do botão "Agendar": WhatsApp > telefone > seção de contato. */
export function getBookingHref(): { href: string; external: boolean } {
  const wa = getWhatsappHref();
  if (wa) return { href: wa, external: true };
  const tel = getPhoneHref();
  if (tel) return { href: tel, external: false };
  return { href: "#contato", external: false };
}

export function formatAddress(address: Address): string {
  const line1 = [address.street, address.complement].filter(Boolean).join(", ");
  return `${line1}, ${address.district}, ${address.city}/${address.state}`;
}

export function getSocialLinks() {
  const labels: Record<keyof SiteConfig["social"], string> = {
    instagram: "Instagram",
    facebook: "Facebook",
    linkedin: "LinkedIn",
    youtube: "YouTube",
  };
  return (Object.keys(siteConfig.social) as (keyof SiteConfig["social"])[])
    .filter((key) => Boolean(siteConfig.social[key]))
    .map((key) => ({ key, label: labels[key], href: siteConfig.social[key] as string }));
}
