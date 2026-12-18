import { siteConfig } from "@/config/site";

type SignatureProps = {
  as?: "a" | "span";
  href?: string;
  className?: string;
};

/** Assinatura tipográfica: Fernanda (itálico) Montenegro + ODONTOLOGIA. */
export function Signature({ as = "a", href = "#inicio", className = "" }: SignatureProps) {
  const content = (
    <>
      <span className="signature__name">
        <em>Fernanda</em> Montenegro
      </span>
      <span className="signature__role" aria-hidden="true">
        Odontologia
      </span>
    </>
  );

  if (as === "span") {
    return <span className={`signature ${className}`}>{content}</span>;
  }

  return (
    <a href={href} className={`signature ${className}`} aria-label={`${siteConfig.brand}. Voltar ao início`}>
      {content}
    </a>
  );
}
