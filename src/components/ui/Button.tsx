import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "gold" | "ghost";
  size?: "md" | "sm";
  external?: boolean;
  icon?: boolean;
};

/**
 * Link com aparência de botão: preenchimento que sobe no hover
 * e rótulo duplicado que "rola" verticalmente.
 */
export function Button({
  variant = "gold",
  size = "md",
  external,
  icon = true,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = ["btn", variant === "ghost" && "btn--ghost", size === "sm" && "btn--sm", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span className="btn__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon ? <ArrowUpRight className="btn__icon" aria-hidden="true" strokeWidth={1.5} /> : null}
      {external ? <span className="sr-only"> (abre em nova aba)</span> : null}
    </a>
  );
}
