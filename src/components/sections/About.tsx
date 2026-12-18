import { about } from "@/content/home";
import { pad } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Picture } from "@/components/ui/Picture";

export function About() {
  return (
    <section id="sobre" className="section about theme-light" aria-labelledby="sobre-title">
      <div className="shell grid-12 about__layout">
        <header className="about__heading">
          <Eyebrow index={about.index}>{about.label}</Eyebrow>
          <h2 id="sobre-title" className="about__name" data-split>
            <span className="about__name-first">{about.firstName}</span>
            <span className="about__name-last">{about.lastName}</span>
          </h2>
        </header>

        <div className="about__visual">
          <span className="about__rule" aria-hidden="true" data-draw="y" />
          {about.portrait ? (
            <Picture
              name={about.portrait}
              sizes="(min-width: 1024px) 34vw, 86vw"
              className="about__portrait"
              parallax={0.1}
            />
          ) : (
            <figure className="frame about__portrait crop-marks m-0" data-mask>
              <span className="crop-marks__b" aria-hidden="true" />
              <Picture
                name={about.images.main}
                sizes="(min-width: 1024px) 34vw, 86vw"
                className="absolute inset-0 about__portrait-img"
                tone="mono"
                parallax={0.1}
                alt=""
              />
              <figcaption className="about__placeholder">
                <span className="about__monogram" aria-hidden="true">
                  <em>F</em>M
                </span>
                <span className="about__placeholder-note">{about.portraitPlaceholderNote}</span>
              </figcaption>
            </figure>
          )}
          <div className="about__detail" data-speed="1.1">
            <Picture name={about.images.detail} sizes="(min-width: 1024px) 20vw, 40vw" className="h-full" />
          </div>
        </div>

        <div className="about__text">
          <p className="about__kicker" data-split>
            {about.kicker}
          </p>
          <div className="about__copy body-copy muted-light" data-reveal="stagger">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="about__principles">
            {about.principles.map((item, i) => (
              <li key={item.title} data-reveal>
                <span className="hairline block" aria-hidden="true" data-draw />
                <span className="principle__num">{pad(i + 1)}</span>
                <h3 className="principle__title">{item.title}</h3>
                <p className="principle__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
