import { ArrowUpRight } from "lucide-react";
import { contactSection } from "@/content/home";
import {
  formatAddress,
  getBookingHref,
  getEmailHref,
  getPhoneHref,
  getSocialLinks,
  getWhatsappHref,
  siteConfig,
} from "@/config/site";
import { renderEmphasis } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Magnetic } from "@/components/ui/Magnetic";
import { Picture } from "@/components/ui/Picture";

type Channel = { label: string; value: string | null; href?: string | null; external?: boolean };

export function Contact() {
  const booking = getBookingHref();
  const { contact, address, hours } = siteConfig;
  const socials = getSocialLinks();

  const channels: Channel[] = [
    { label: "WhatsApp", value: contact.whatsapp ? "Enviar mensagem" : null, href: getWhatsappHref(), external: true },
    { label: "Telefone", value: contact.phone, href: getPhoneHref() },
    { label: "E-mail", value: contact.email, href: getEmailHref() },
    { label: "Endereço", value: address ? formatAddress(address) : null, href: address?.mapsUrl, external: true },
    { label: "Horários", value: hours.length ? hours.map((h) => `${h.days}: ${h.hours}`).join(" · ") : null },
    {
      label: "Redes",
      value: socials.length ? socials.map((s) => s.label).join(" · ") : null,
      href: socials[0]?.href,
      external: true,
    },
  ];

  return (
    <section id="contato" className="section contact theme-dark" aria-labelledby="contato-title">
      <div className="contact__bg" aria-hidden="true">
        <div className="absolute inset-0" data-parallax="0.1">
          <Picture name={contactSection.image} sizes="100vw" className="h-full" tone="none" alt="" />
        </div>
      </div>

      <div className="shell grid-12 contact__layout">
        <div className="contact__main">
          <Eyebrow index={contactSection.index}>{contactSection.label}</Eyebrow>
          <h2 id="contato-title" className="contact__title" data-split>
            {renderEmphasis(contactSection.title)}
          </h2>
          <p className="lead contact__lead" data-reveal>
            {contactSection.lead}
          </p>
          <div className="contact__cta-row" data-reveal>
            <Magnetic strength={0.35}>
              <a
                href={booking.href}
                className="orbit"
                aria-label={booking.external ? `${contactSection.cta} (abre em nova aba)` : "Agendar consulta"}
                {...(booking.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <svg className="orbit__ring" viewBox="0 0 100 100" aria-hidden="true">
                  <defs>
                    <path id="orbit-path" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                  </defs>
                  <text>
                    <textPath href="#orbit-path" textLength="246" lengthAdjust="spacing">
                      Agende sua consulta · Agende sua consulta ·
                    </textPath>
                  </text>
                </svg>
                <ArrowUpRight className="orbit__icon" strokeWidth={1.25} aria-hidden="true" />
              </a>
            </Magnetic>
            <p className="max-w-[22ch] text-sm leading-relaxed text-white/70">
              Atendimento com hora marcada, para que cada consulta aconteça sem pressa.
            </p>
          </div>
        </div>

        <ul className="contact__channels" aria-label="Canais de contato" data-reveal="stagger">
          {channels.map((c) => (
            <li key={c.label} className="channel">
              <span className="channel__label">{c.label}</span>
              {c.value && c.href ? (
                <a
                  href={c.href}
                  className="channel__value link-line"
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {c.value}
                </a>
              ) : c.value ? (
                <span className="channel__value">{c.value}</span>
              ) : (
                <span className="channel__value channel__value--pending">{contactSection.pendingLabel}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
