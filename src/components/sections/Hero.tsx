import Image from "next/image";
import { hero } from "@/content/home";
import { media } from "@/content/media";
import { getBookingHref, siteConfig } from "@/config/site";
import { renderEmphasis } from "@/lib/text";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroMotion } from "./HeroMotion";

export function Hero() {
  const img = media[hero.image];
  const booking = getBookingHref();

  return (
    <section id="inicio" className="hero theme-dark" aria-labelledby="hero-title" data-hero>
      <div className="hero__media">
        {/* scroll + escala de entrada */}
        <div className="hero__media-inner" data-hero-media>
          {/* deriva pelo ponteiro */}
          <div className="hero__media-drift" data-hero-drift>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              quality={80}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="hero__img"
              style={{ objectPosition: img.focus }}
            />
          </div>
        </div>
        <div className="hero__curtain" data-hero-curtain aria-hidden="true" />
        <div className="hero__frame crop-marks" aria-hidden="true" data-hero-fade>
          <span className="crop-marks__b" />
        </div>
      </div>

      <div className="hero__content shell">
        <p className="eyebrow hero__eyebrow" data-hero-fade>
          <span className="eyebrow__rule" aria-hidden="true" />
          <span>{hero.eyebrow}</span>
        </p>

        <h1 id="hero-title" className="hero__title" data-hero-title>
          {hero.titleLines.map((line, i) => (
            <span key={i} className="hero__line" data-hero-line>
              <span>{renderEmphasis(line)}</span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <span className="hero__rule" aria-hidden="true" data-hero-rule />
          <p className="hero__lead" data-hero-fade>
            {hero.lead}
          </p>
          <div className="hero__ctas" data-hero-fade>
            <Magnetic>
              <Button href={booking.href} external={booking.external}>
                {hero.primaryCta}
              </Button>
            </Magnetic>
            <a href={hero.secondaryCta.href} className="text-link">
              <span className="text-link__line" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>
          <a href="#filosofia" className="hero__scroll" data-hero-fade>
            <span>Role</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="hero__aside" aria-hidden="true">
        <span className="block" data-hero-fade>
          {siteConfig.name} · {siteConfig.tagline}
        </span>
      </p>

      <HeroMotion />
    </section>
  );
}
