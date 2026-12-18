"use client";

import { useState } from "react";

type Props = { items: { q: string; a: string }[] };

/** Acordeão acessível com animação de altura em CSS (grid-template-rows). */
export function FaqList({ items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="faq__list" data-reveal="stagger">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
            <h3 className="faq-item__heading">
              <button
                type="button"
                id={`faq-${i}-botao`}
                className="faq-item__trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}-painel`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="faq-item__q">{item.q}</span>
                <span className="faq-item__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-${i}-painel`} className="faq-item__panel" role="region" aria-labelledby={`faq-${i}-botao`}>
              <div inert={!isOpen}>
                <p className="faq-item__a body-copy">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
