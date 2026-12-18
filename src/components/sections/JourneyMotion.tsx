"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";

/** Parte da rolagem fixada reservada à leitura da última etapa (proporcional ao percurso). */
const HOLD = 0.15;
/** Opacidade das etapas ainda fora da tela. */
const DIM = 0.25;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Desktop: fixa a seção e converte a rolagem vertical em percurso horizontal.
 *
 * O percurso é medido a partir da posição real da última etapa (offsets,
 * imunes ao transform aplicado), descontando a largura útil da área visível,
 * sem a barra de rolagem. A seção só é liberada depois que a etapa 05 encosta
 * na margem direita e permanece um trecho (HOLD) parada para leitura.
 *
 * Opacidade e parallax são derivados da posição atual da trilha a cada
 * renderização da timeline. Por isso funcionam igual nos dois sentidos da
 * rolagem e não dependem de gatilhos calculados por containerAnimation.
 */
export function JourneyMotion() {
  useGSAP(() => {
    const section = document.querySelector<HTMLElement>("[data-journey]");
    const track = section?.querySelector<HTMLElement>("[data-journey-track]");
    if (!section || !track) return;
    const mm = gsap.matchMedia();

    mm.add(MQ.desktop, () => {
      const steps = gsap.utils.toArray<HTMLElement>(".journey__step", track);
      const last = steps[steps.length - 1];
      const media = section.querySelector<HTMLElement>(".journey__media");
      const parallax = section.querySelector<HTMLElement>("[data-journey-parallax]");
      const bar = section.querySelector<HTMLElement>("[data-journey-bar]");
      if (!last) return;

      // Medidas em coordenadas da área visível com a trilha em x = 0.
      let distance = 0;
      let visibleWidth = 0;
      let stepBoxes: { left: number; width: number; parts: Element[] }[] = [];
      let mediaBox = { left: 0, width: 0 };

      // Offsets ignoram o transform da trilha, então medir com o pin ativo é seguro.
      // A largura útil vem do documento (sem barra de rolagem), nunca da seção
      // fixada, que mantém a largura antiga até o refresh terminar.
      const measure = () => {
        visibleWidth = document.documentElement.clientWidth;
        const endGap = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const base = track.offsetLeft;
        const lastRight = base + last.offsetLeft + last.offsetWidth;
        distance = Math.max(0, Math.ceil(lastRight + endGap - visibleWidth));
        stepBoxes = steps.map((step) => ({
          left: base + step.offsetLeft,
          width: step.offsetWidth,
          parts: Array.from(step.children),
        }));
        if (media) mediaBox = { left: base + media.offsetLeft, width: media.offsetWidth };
      };

      // Opacidade: proporcional à fração da etapa já visível (1 = inteira na tela).
      const render = () => {
        const x = Number(gsap.getProperty(track, "x")) || 0;
        stepBoxes.forEach(({ left, width, parts }) => {
          const visible = clamp01((visibleWidth - (left + x)) / width);
          gsap.set(parts, { opacity: DIM + (1 - DIM) * visible });
        });
        if (parallax && mediaBox.width) {
          const progress = clamp01((visibleWidth - (mediaBox.left + x)) / (visibleWidth + mediaBox.width));
          gsap.set(parallax, { xPercent: -8 + 16 * progress });
        }
      };

      measure();

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => {
            measure();
            return `+=${Math.round(distance * (1 + HOLD))}`;
          },
          pin: true,
          // Sem atraso: a liberação da seção coincide com o fim real do percurso.
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: render,
        },
      });

      tl.to(
        track,
        {
          x: () => {
            measure();
            return -distance;
          },
          duration: 1,
        },
        0,
      )
        .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
        .to({}, { duration: HOLD });

      render();

      // Estilos aplicados nos callbacks não são registrados pelo contexto:
      // limpa-os ao sair do breakpoint (ex.: janela reduzida para tablet).
      return () => {
        gsap.set(
          steps.flatMap((step) => Array.from(step.children)),
          { clearProps: "opacity" },
        );
        if (parallax) gsap.set(parallax, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  });

  return null;
}
