// Single source of truth for company + team data.

export const LANGS = ["en", "es", "de", "pt"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export const COMPANY = {
  name: "Infinico Software",
  domain: "infinicosoftware.com",
  url: "https://infinicosoftware.com",
  email: "martin@infinicosoftware.com",
  whatsapp: "59899260028",
  city: "Montevideo, Uruguay",
  linkedin: "",
} as const;

// Legal identity of the owner of the Infinico Software brand (shown in the footer and legal pages).
export const LEGAL = {
  name: "BERNHEIM BASILE MARTIN",
  rut: "220982420010",
  address: "Cap. Luis de Medina Torres 876, Montevideo 11300, Uruguay",
  phone: "+598 99 260 028",
  phoneTel: "+59899260028",
  email: "martin@infinicosoftware.com",
  whatsappUrl: "https://wa.me/59899260028",
} as const;

// Localized slugs of the legal/contact pages: /{lang}/{slug}/
export const PAGE_KEYS = ["contact", "privacy", "terms"] as const;
export type PageKey = (typeof PAGE_KEYS)[number];
export const PAGE_SLUGS: Record<PageKey, Record<Lang, string>> = {
  contact: { es: "contacto", en: "contact", de: "kontakt", pt: "contato" },
  privacy: { es: "privacidad", en: "privacy", de: "datenschutz", pt: "privacidade" },
  terms: { es: "terminos", en: "terms", de: "agb", pt: "termos" },
};

export interface Profile {
  slug: "martin" | "felipe";
  firstName: string;
  lastName: string;
  role: Record<Lang, string>;
  email: string;
  phone: string; // international, no +
  whatsapp: string;
  wechatId?: string;
  linkedin?: string;
}

const founderCEO: Record<Lang, string> = {
  en: "Founder & CEO",
  es: "Fundador & CEO",
  de: "Gründer & CEO",
  pt: "Fundador & CEO",
};
const founderCTO: Record<Lang, string> = {
  en: "Founder & CTO",
  es: "Fundador & CTO",
  de: "Gründer & CTO",
  pt: "Fundador & CTO",
};

export const PROFILES: Record<Profile["slug"], Profile> = {
  martin: {
    slug: "martin",
    firstName: "Martin",
    lastName: "Bernheim",
    role: founderCEO,
    email: "martin@infinicosoftware.com",
    phone: "59899260028",
    whatsapp: "59899260028",
    wechatId: "wxid-mbinf42-b",
    linkedin: "https://www.linkedin.com/in/martin-b-782307137",
  },
  felipe: {
    slug: "felipe",
    firstName: "Felipe",
    lastName: "Osano",
    role: founderCTO,
    email: "felipe@infinicosoftware.com",
    phone: "59891441007",
    whatsapp: "59891441007",
    linkedin: "https://www.linkedin.com/in/felipe-osano-875594187/",
  },
};
