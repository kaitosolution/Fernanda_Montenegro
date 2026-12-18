"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "@/content/home";
import { getBookingHref, getSocialLinks, siteConfig } from "@/config/site";
import { Signature } from "@/components/ui/Signature";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { getLenis } from "@/components/motion/SmoothScroll";
import { pad } from "@/lib/text";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("inicio");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const booking = getBookingHref();
  const socials = getSocialLinks();

  // Estado de rolagem: fundo sólido e ocultar ao descer
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - last;
      if (y < window.innerHeight * 0.9 || delta < -6) setHidden(false);
      else if (delta > 6) setHidden(true);
      if (Math.abs(delta) > 6) last = y;
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Seção ativa na navegação
  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Menu aberto: trava rolagem, isola o restante da página, Esc fecha
  useEffect(() => {
    const lenis = getLenis();
    const outside = document.querySelectorAll<HTMLElement>("main, footer");
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      outside.forEach((el) => el.setAttribute("inert", ""));
      const first = menuRef.current?.querySelector<HTMLElement>("a");
      window.setTimeout(() => first?.focus(), 350);
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      outside.forEach((el) => el.removeAttribute("inert"));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Fecha o menu se a tela crescer para desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const headerClass = [
    "site-header",
    scrolled && "is-scrolled",
    hidden && !open && "is-hidden",
    open && "menu-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="shell site-header__inner">
          <Signature />

          <nav className="site-nav" aria-label="Navegação principal">
            <ul className="site-nav__list">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="site-nav__link"
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Magnetic>
              <Button href={booking.href} external={booking.external} variant="ghost" size="sm">
                Agendar
              </Button>
            </Magnetic>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Fechar" : "Menu"}</span>
            <span className="menu-toggle__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={menuRef}
        className={`mobile-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <nav aria-label="Navegação do menu">
          <ul className="mobile-menu__list">
            {navigation.map((item, i) => (
              <li key={item.id} className="mobile-menu__item">
                <a
                  href={item.href}
                  className="mobile-menu__link"
                  style={{ transitionDelay: open ? `${0.25 + i * 0.07}s` : "0s" }}
                  tabIndex={open ? 0 : -1}
                  onClick={() => close(false)}
                >
                  <small>{pad(i + 1)}</small>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <Button
            href={booking.href}
            external={booking.external}
            tabIndex={open ? 0 : -1}
            onClick={() => close(false)}
          >
            Agendar consulta
          </Button>
          <p className="text-xs tracking-[0.2em] uppercase text-white/60">
            {siteConfig.tagline}
          </p>
          {socials.length > 0 ? (
            <ul className="flex gap-6 text-sm">
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line" tabIndex={open ? 0 : -1}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </>
  );
}
