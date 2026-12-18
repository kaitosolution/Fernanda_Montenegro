import { faq } from "@/content/home";
import { renderEmphasis } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqList } from "./FaqList";

export function Faq() {
  return (
    <section id="duvidas" className="section faq theme-light" aria-labelledby="duvidas-title">
      <div className="shell grid-12 faq__layout">
        <header className="faq__head">
          <Eyebrow index={faq.index}>{faq.label}</Eyebrow>
          <h2 id="duvidas-title" className="h2 faq__title" data-split>
            {renderEmphasis(faq.title)}
          </h2>
          <p className="lead muted-light faq__intro" data-reveal>
            {faq.intro}
          </p>
          <a href="#contato" className="text-link text-gold-ink" data-reveal>
            <span className="text-link__line" aria-hidden="true" />
            Falar com o consultório
          </a>
        </header>
        <FaqList items={faq.items} />
      </div>
    </section>
  );
}
