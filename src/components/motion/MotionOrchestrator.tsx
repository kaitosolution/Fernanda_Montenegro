"use client";

import { gsap, MQ, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Orquestrador de animações declarativas.
 * As seções (Server Components) apenas marcam elementos com atributos:
 *
 *  data-split            títulos revelados linha a linha (máscara)
 *  data-reveal           entrada suave (y + opacidade)
 *  data-reveal="stagger" entrada escalonada dos filhos diretos
 *  data-mask[="left"]    revelação da imagem por máscara (clip-path)
 *  data-parallax="0.12"  parallax interno de imagem (proporção extra)
 *  data-speed="1"        deslocamento vertical do elemento inteiro
 *  data-speed-lg="1"     idem, apenas no desktop
 *  data-draw[="y"]       linhas que se desenham
 *  data-words            palavras que acendem conforme a rolagem
 *  data-marquee="-1"     faixa tipográfica deslocada pela rolagem
 *
 * Tudo roda somente com prefers-reduced-motion: no-preference.
 */
export function MotionOrchestrator() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

      // Títulos por linhas
      q<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 108,
              duration: 1.3,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            });
          },
        });
      });

      // Entradas suaves
      q<HTMLElement>("[data-reveal]").forEach((el) => {
        const stagger = el.dataset.reveal === "stagger";
        gsap.from(stagger ? el.children : el, {
          y: 32,
          autoAlpha: 0,
          duration: 1.2,
          stagger: stagger ? 0.1 : 0,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Máscaras de imagem
      q<HTMLElement>("[data-mask]").forEach((el) => {
        const fromLeft = el.dataset.mask === "left";
        const img = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        tl.fromTo(
          el,
          { clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
        );
        if (img) tl.from(img, { scale: 1.3, duration: 2, ease: "expo.out" }, 0.1);
      });

      // Parallax interno
      q<HTMLElement>("[data-parallax]").forEach((el) => {
        const p = parseFloat(el.dataset.parallax || "0.12");
        const amount = (p / (1 + 2 * p)) * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // Deslocamento do elemento inteiro
      q<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        gsap.fromTo(
          el,
          { y: speed * 60 },
          {
            y: speed * -60,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Linhas
      q<HTMLElement>("[data-draw]").forEach((el) => {
        const vertical = el.dataset.draw === "y";
        gsap.from(el, {
          [vertical ? "scaleY" : "scaleX"]: 0,
          transformOrigin: vertical ? "top center" : "left center",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // Palavras que acendem
      q<HTMLElement>("[data-words]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", wordsClass: "word" });
        gsap.to(split.words, {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: 0.6 },
        });
      });

      // Faixas tipográficas
      q<HTMLElement>("[data-marquee]").forEach((el) => {
        const dir = parseFloat(el.dataset.marquee || "-1");
        gsap.fromTo(
          el,
          { xPercent: dir > 0 ? -28 : 0 },
          {
            xPercent: dir > 0 ? 0 : -28,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    // Deslocamentos que só fazem sentido no grid desktop
    mm.add(MQ.desktop, () => {
      gsap.utils.toArray<HTMLElement>("[data-speed-lg]").forEach((el) => {
        const speed = parseFloat(el.dataset.speedLg || "1");
        gsap.fromTo(
          el,
          { y: speed * 70 },
          {
            y: speed * -70,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  });

  return null;
}
