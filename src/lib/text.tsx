import { Fragment, type ReactNode } from "react";

/**
 * Converte trechos entre *asteriscos* em <em className="emph">.
 * Ex.: "começa no *cuidado*." → começa no <em>cuidado</em>.
 */
export function renderEmphasis(text: string, className = "emph"): ReactNode {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className={className}>
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Remove a marcação de ênfase (para atributos, metadados, aria-label). */
export function stripEmphasis(text: string): string {
  return text.replace(/\*/g, "");
}

export const pad = (n: number) => String(n).padStart(2, "0");
