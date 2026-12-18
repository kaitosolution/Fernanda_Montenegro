import { siteConfig } from "@/config/site";
import { faq, treatments } from "@/content/home";

/**
 * Dados estruturados Schema.org.
 * Apenas informações confirmadas entram no JSON-LD: campos nulos
 * em siteConfig são omitidos (nada de telefone ou endereço fictício).
 */
export function buildStructuredData() {
  const { url, brand, description, contact, address, hours, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);

  const dentist: Record<string, unknown> = {
    "@type": "Dentist",
    "@id": `${url}/#consultorio`,
    name: brand,
    description,
    url,
    image: `${url}/opengraph-image`,
    availableService: treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t.name,
      description: t.description,
    })),
  };
  if (contact.phone) dentist.telephone = contact.phone;
  if (contact.email) dentist.email = contact.email;
  if (sameAs.length) dentist.sameAs = sameAs;
  if (address) {
    dentist.address = {
      "@type": "PostalAddress",
      streetAddress: [address.street, address.complement].filter(Boolean).join(", "),
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    };
  }
  const specs = hours.filter((h) => h.schemaDays && h.opens && h.closes);
  if (specs.length) {
    dentist.openingHoursSpecification = specs.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    }));
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: brand,
        inLanguage: siteConfig.locale,
      },
      dentist,
      {
        "@type": "FAQPage",
        "@id": `${url}/#duvidas`,
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
