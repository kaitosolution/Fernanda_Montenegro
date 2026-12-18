"use client";

import { useState } from "react";
import type { Treatment } from "@/content/home";
import { pad } from "@/lib/text";
import { Picture } from "@/components/ui/Picture";

type Props = {
  items: Treatment[];
  booking: { href: string; external: boolean };
};

/**
 * Lista editorial interativa.
 * - Passar o ponteiro / focar: troca a fotografia fixa (desktop).
 * - Clicar: expande o painel com detalhes (acordeão acessível).
 */
export function TreatmentExplorer({ items, booking }: Props) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(0);

  const activate = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  return (
    <div className="treatments__body">
      <ul className="treat-list" data-reveal="stagger">
        {items.map((t, i) => {
          const isOpen = open === i;
          const id = `trat-${t.slug}`;
          return (
            <li
              key={t.slug}
              id={t.slug}
              className={`treat ${active === i ? "is-active" : ""} ${isOpen ? "is-open" : ""}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && activate(i)}
            >
              <h3 className="treat__heading">
                <button
                  type="button"
                  className="treat__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-painel`}
                  id={`${id}-botao`}
                  onFocus={() => activate(i)}
                  onClick={() => {
                    activate(i);
                    setOpen(isOpen ? null : i);
                  }}
                >
                  <span className="treat__index">{pad(i + 1)}</span>
                  <span className="treat__name">{t.name}</span>
                  <span className="treat__toggle" aria-hidden="true" />
                </button>
              </h3>
              <div
                className="treat__panel"
                id={`${id}-painel`}
                role="region"
                aria-labelledby={`${id}-botao`}
              >
                <div className="treat__panel-inner" inert={!isOpen}>
                  <div className="treat__panel-content">
                    <p className="treat__summary">{t.summary}</p>
                    <Picture
                      name={t.image}
                      sizes="(min-width: 768px) 80vw, 92vw"
                      className="treat__mobile-media"
                    />
                    <p className="body-copy muted-dark m-0">{t.description}</p>
                    <ul className="treat__steps" aria-label={`Etapas: ${t.name}`}>
                      {t.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <a
                      href={booking.href}
                      className="text-link treat__cta text-gold"
                      {...(booking.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="text-link__line" aria-hidden="true" />
                      Agendar avaliação
                    </a>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="treat-visual" aria-hidden="true">
        <div className="treat-visual__stage" data-mask>
          {items.map((t, i) => (
            <div
              key={t.slug}
              className={`treat-visual__img ${active === i ? "is-active" : ""} ${prev === i ? "is-prev" : ""}`}
            >
              <Picture name={t.image} sizes="(min-width: 1024px) 38vw, 1px" className="h-full w-full" alt="" />
            </div>
          ))}
          <div className="treat-visual__caption">
            <span className="treat-visual__num">{pad(active + 1)}</span>
            <span className="treat-visual__label">{items[active].summary}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
