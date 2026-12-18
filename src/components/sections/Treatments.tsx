import { treatments, treatmentsSection } from "@/content/home";
import { renderEmphasis } from "@/lib/text";
import { getBookingHref } from "@/config/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TreatmentExplorer } from "./TreatmentExplorer";

export function Treatments() {
  const booking = getBookingHref();
  return (
    <section id="tratamentos" className="section treatments theme-dark" aria-labelledby="tratamentos-title">
      <div className="shell">
        <header className="treatments__head">
          <div>
            <Eyebrow index={treatmentsSection.index}>{treatmentsSection.label}</Eyebrow>
            <h2 id="tratamentos-title" className="h2 treatments__title" data-split>
              {renderEmphasis(treatmentsSection.title)}
            </h2>
          </div>
          <p className="lead muted-dark treatments__intro" data-reveal>
            {treatmentsSection.intro}
          </p>
        </header>

        <TreatmentExplorer items={treatments} booking={booking} />

        <p className="treatments__disclaimer" data-reveal>
          {treatmentsSection.disclaimer}
        </p>
      </div>
    </section>
  );
}
