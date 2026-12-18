import { testimonials } from "@/content/home";
import { renderEmphasis } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Estrutura pronta para depoimentos reais e autorizados.
 * Só é renderizada quando `testimonials.enabled` é true E há itens.
 */
export function Testimonials() {
  if (!testimonials.enabled || testimonials.items.length === 0) return null;

  return (
    <section id="depoimentos" className="section testimonials theme-light" aria-labelledby="depoimentos-title">
      <div className="shell grid-12">
        <header className="col-span-12 lg:col-span-4">
          <Eyebrow>{testimonials.label}</Eyebrow>
          <h2 id="depoimentos-title" className="h2 mt-7" data-split>
            {renderEmphasis(testimonials.title)}
          </h2>
        </header>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          {testimonials.items.map((t) => (
            <figure key={t.author} className="testimonial m-0" data-reveal>
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption>
                {t.author}
                {t.context ? `, ${t.context}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
