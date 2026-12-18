import { manifesto } from "@/content/home";
import { renderEmphasis } from "@/lib/text";

export function Manifesto() {
  return (
    <section id="filosofia" className="manifesto theme-light" aria-label={manifesto.label}>
      <div className="shell relative">
        <p className="manifesto__label eyebrow" data-reveal>
          <span className="eyebrow__rule" aria-hidden="true" data-draw />
          <span>{manifesto.label}</span>
        </p>
        <p className="manifesto__text" data-words>
          {renderEmphasis(manifesto.text, "")}
        </p>
      </div>
      <span className="manifesto__mark" aria-hidden="true" data-marquee="1">
        FM
      </span>
    </section>
  );
}
