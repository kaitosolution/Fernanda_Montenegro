type EyebrowProps = {
  index?: string;
  children: React.ReactNode;
  className?: string;
};

/** Rótulo editorial de seção: "01 ——— Sobre". */
export function Eyebrow({ index, children, className = "" }: EyebrowProps) {
  return (
    <p className={`eyebrow ${className}`} data-reveal>
      {index ? <span className="eyebrow__index">{index}</span> : null}
      <span className="eyebrow__rule" aria-hidden="true" data-draw />
      <span>{children}</span>
    </p>
  );
}
