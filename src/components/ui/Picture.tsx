import Image from "next/image";
import { media, type MediaKey } from "@/content/media";

type PictureProps = {
  name: MediaKey;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** Elemento interno extra para parallax (data-parallax-inner). */
  parallax?: number;
  tone?: "warm" | "mono" | "none";
  alt?: string;
  quality?: 70 | 80;
};

/**
 * Imagem com moldura (`.frame`), tratamento de cor unificado e
 * suporte opcional a parallax interno. Usa sempre `fill`, portanto o
 * elemento pai define a proporção (aspect-ratio) — sem layout shift.
 */
export function Picture({
  name,
  sizes,
  className = "",
  imgClassName = "",
  preload = false,
  parallax,
  tone = "warm",
  alt,
  quality = 70,
}: PictureProps) {
  const m = media[name];
  const toneClass = tone === "warm" ? "tone" : tone === "mono" ? "tone-mono" : "";

  const img = (
    <Image
      src={m.src}
      alt={alt ?? m.alt}
      fill
      sizes={sizes}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      quality={quality}
      className={`${toneClass} ${imgClassName}`}
      style={{ objectFit: "cover", objectPosition: m.focus ?? "50% 50%" }}
    />
  );

  return (
    <div className={`frame ${className}`}>
      {parallax ? (
        <div
          className="absolute inset-x-0"
          style={{ top: `-${parallax * 100}%`, bottom: `-${parallax * 100}%` }}
          data-parallax={parallax}
        >
          {img}
        </div>
      ) : (
        img
      )}
    </div>
  );
}
