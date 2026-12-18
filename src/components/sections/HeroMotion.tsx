"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";

/**
 * Hero: entrada cinematográfica (cortina → imagem → título → detalhes),
 * parallax de saída na rolagem e leve deriva da fotografia pelo ponteiro.
 */
export function HeroMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>("[data-hero]");
    if (!root) return;
    const mm = gsap.matchMedia();

    const media = root.querySelector("[data-hero-media]");
    const drift = root.querySelector("[data-hero-drift]");
    const curtain = root.querySelector("[data-hero-curtain]");
    const lines = root.querySelectorAll("[data-hero-line] > span");
    const fades = root.querySelectorAll("[data-hero-fade]");
    const rule = root.querySelector("[data-hero-rule]");
    const title = root.querySelector("[data-hero-title]");

    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(curtain, { scaleX: 1 }, { scaleX: 0, duration: 1.7, ease: "expo.inOut" }, 0.1)
        .fromTo(media, { scale: 1.24 }, { scale: 1, duration: 2.8 }, 0.1)
        .fromTo(
          lines,
          { yPercent: 110, y: 0, rotate: 2.5 },
          { yPercent: 0, y: 0, rotate: 0, duration: 1.6, stagger: 0.13 },
          0.6,
        )
        .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 1.0)
        .fromTo(fades, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.2);

      // Saída: a imagem desce mais devagar que o título
      gsap.to(media, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(title, {
        yPercent: -16,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });

    // Profundidade: fotografia e título se deslocam em sentidos opostos
    mm.add(`${MQ.finePointer} and (min-width: 1024px)`, () => {
      const dx = gsap.quickTo(drift, "x", { duration: 1.6, ease: "power3.out" });
      const dy = gsap.quickTo(drift, "y", { duration: 1.6, ease: "power3.out" });
      const tx = gsap.quickTo(title, "x", { duration: 1.8, ease: "power3.out" });
      gsap.set(drift, { scale: 1.04 });

      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        dx(nx * -22);
        dy(ny * -14);
        tx(nx * 10);
      };
      const onLeave = () => {
        dx(0);
        dy(0);
        tx(0);
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
      return () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => mm.revert();
  });

  return null;
}
