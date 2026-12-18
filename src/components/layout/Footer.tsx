import { navigation, treatments } from "@/content/home";
import { getEmailHref, getPhoneHref, getSocialLinks, getWhatsappHref, siteConfig } from "@/config/site";
import { BackToTop } from "./BackToTop";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const socials = getSocialLinks();
  const { professional, contact } = siteConfig;
  const registry = [professional.title, professional.cro].filter(Boolean).join(" · ");
  const contactLinks = [
    { label: "WhatsApp", href: getWhatsappHref(), value: contact.whatsapp ? "WhatsApp" : null },
    { label: "Telefone", href: getPhoneHref(), value: contact.phone },
    { label: "E-mail", href: getEmailHref(), value: contact.email },
  ].filter((c) => c.href && c.value);

  return (
    <footer className="footer theme-dark" aria-labelledby="footer-title">
      <div className="shell">
        <h2 id="footer-title" className="footer__signature" data-split>
          <span>Fernanda </span>
          <em>Montenegro</em>
        </h2>

        <div className="footer__grid">
          <div>
            <p className="signature__role">Odontologia</p>
            <p className="footer__note">{siteConfig.description}</p>
            <p className="footer__note">
              {registry ? registry : "Registro profissional (CRO): a informar."}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h3 className="footer__heading">Navegação</h3>
            <ul className="footer__list">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="link-line">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="footer__heading">Tratamentos</h3>
            <ul className="footer__list">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <a href="#tratamentos" className="link-line">
                    {t.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contato</h3>
            <ul className="footer__list">
              {contactLinks.length > 0 ? (
                contactLinks.map((c) => (
                  <li key={c.label}>
                    <a href={c.href as string} className="link-line">
                      {c.value}
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-white/60 italic">Canais em breve</li>
              )}
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} className="link-line" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © <CurrentYear /> {siteConfig.brand}. Todos os direitos reservados.
          </p>
          <p>Imagens meramente ilustrativas e provisórias.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
