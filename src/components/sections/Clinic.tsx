import { clinic } from "@/content/home";
import { pad, renderEmphasis } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Picture } from "@/components/ui/Picture";

const SIZES = {
  wide: "(min-width: 1024px) 56vw, 80vw",
  portrait: "(min-width: 1024px) 32vw, 80vw",
  square: "(min-width: 1024px) 32vw, 80vw",
};

export function Clinic() {
  return (
    <section id="consultorio" className="section clinic theme-light" aria-labelledby="consultorio-title">
      <div className="shell clinic__head">
        <div>
          <Eyebrow index={clinic.index}>{clinic.label}</Eyebrow>
          <h2 id="consultorio-title" className="h2 clinic__title" data-split>
            {renderEmphasis(clinic.title)}
          </h2>
        </div>
        <div className="clinic__aside" data-reveal="stagger">
          <p className="lead muted-light m-0">{clinic.text}</p>
          <p className="clinic__notice m-0">{clinic.notice}</p>
        </div>
      </div>

      <div className="clinic__marquee" aria-hidden="true">
        <span data-marquee="-1">Consultório · Luz · Silêncio · Consultório · Luz · Silêncio ·</span>
      </div>

      <ul className="clinic__gallery" aria-label="Galeria do consultório (imagens conceituais)">
        {clinic.gallery.map((item, i) => (
          <li key={item.caption} className="clinic__item" data-ratio={item.ratio}>
            <figure className="m-0" data-speed-lg={i % 2 ? "0.7" : undefined}>
              <Picture
                name={item.image}
                sizes={SIZES[item.ratio]}
                className="clinic__frame"
                parallax={0.12}
              />
              <figcaption className="clinic__caption">
                <b>{pad(i + 1)}</b>
                {item.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="clinic__hint shell" aria-hidden="true">
        <span>Deslize para ver</span>
        <span>{pad(clinic.gallery.length)} ambientes</span>
      </p>
    </section>
  );
}
