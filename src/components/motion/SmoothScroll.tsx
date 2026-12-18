"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/** Acesso à instância do Lenis (null quando o movimento reduzido está ativo). */
export const getLenis = () => lenisInstance;

/** Rolagem até uma âncora, com Lenis quando disponível e foco acessível. */
export function scrollToHash(hash: string) {
  const target = hash === "#inicio" || hash === "#" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!target) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target === document.body ? 0 : target, { duration: 1.6 });
  } else {
    target.scrollIntoView({ behavior: "auto", block: "start" });
  }
  if (target !== document.body) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  history.replaceState(null, "", hash === "#inicio" ? window.location.pathname : hash);
}

/**
 * Rolagem suave (Lenis) sincronizada com o ticker do GSAP/ScrollTrigger.
 * Desativada com prefers-reduced-motion. Também intercepta links internos.
 */
export function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      event.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tick: ((time: number) => void) | null = null;

    if (!reduce) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        autoRaf: false,
      });
      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Recalcula gatilhos depois que as fontes carregam (alturas mudam).
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}
