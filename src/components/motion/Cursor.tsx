"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

const INTERACTIVE = "a, button, [role='button'], summary, label, [data-cursor]";

/** Cursor secundário discreto (anel dourado) — apenas ponteiro fino. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.finePointer, () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      const label = el.querySelector<HTMLSpanElement>(".cursor__label");

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        el.classList.add("is-visible");
        xTo(e.clientX);
        yTo(e.clientY);
        const target = (e.target as HTMLElement).closest<HTMLElement>(INTERACTIVE);
        const text = target?.dataset.cursor;
        el.classList.toggle("is-hover", Boolean(target) && !text);
        el.classList.toggle("is-label", Boolean(text));
        if (label) label.textContent = text ?? "";
      };
      const onLeave = () => el.classList.remove("is-visible");

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor__label" />
    </div>
  );
}
