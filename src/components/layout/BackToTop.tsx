"use client";

import { ArrowUp } from "lucide-react";
import { scrollToHash } from "@/components/motion/SmoothScroll";

export function BackToTop() {
  return (
    <button type="button" className="back-top" onClick={() => scrollToHash("#inicio")}>
      Voltar ao topo
      <span className="back-top__icon" aria-hidden="true">
        <ArrowUp size={16} strokeWidth={1.25} />
      </span>
    </button>
  );
}
