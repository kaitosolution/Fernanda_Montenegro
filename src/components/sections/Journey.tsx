import { journey } from "@/content/home";
import { pad, renderEmphasis } from "@/lib/text";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Picture } from "@/components/ui/Picture";
import { JourneyMotion } from "./JourneyMotion";

export function Journey() {
  return (
    <section id="experiencia" className="section journey theme-dark" aria-labelledby="experiencia-title" data-journey>
      <div className="journey__viewport">
        <ol className="journey__track shell" data-journey-track>
          <li className="journey__intro">
            <Eyebrow index={journey.index}>{journey.label}</Eyebrow>
            <h2 id="experiencia-title" className="h2 journey__title" data-split>
              {renderEmphasis(journey.title)}
            </h2>
            <p className="lead muted-dark journey__intro-text" data-reveal>
              {journey.intro}
            </p>
          </li>
          <li className="journey__media frame" aria-hidden="true" data-mask="left">
            <div className="journey__media-inner" data-journey-parallax>
              <Picture name={journey.image} sizes="(min-width: 1024px) 34vw, 92vw" className="h-full" alt="" />
            </div>
          </li>
          {journey.steps.map((step, i) => (
            <li key={step.title} className="journey__step" data-reveal>
              <span className="journey__num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <div>
                <h3 className="journey__step-title">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="journey__step-text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="journey__progress" aria-hidden="true">
          <span>Jornada</span>
          <span className="journey__bar">
            <span className="journey__bar-fill" data-journey-bar />
          </span>
          <span>{pad(journey.steps.length)} etapas</span>
        </div>
      </div>
      <JourneyMotion />
    </section>
  );
}
