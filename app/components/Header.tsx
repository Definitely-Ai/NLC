"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const labels = {
  en: {
    nav: [
      { href: "/who-we-are", label: "Who We Are" },
      { href: "/im-new", label: "I'm New" },
      { href: "/life-groups", label: "Groups" },
      { href: "/students", label: "Students" },
      { href: "/schools", label: "Schools" },
      { href: "/sermons", label: "Sermons" },
      { href: "/give", label: "Give" },
      { href: "/contact", label: "Contact" },
    ],
    cta: "Plan Your Visit",
    ctaHref: "/im-new#plan-your-visit",
    tagline: "Bonita Springs, FL",
    navigation: "Primary navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to main content",
    switchLanguage: "Cambiar a español",
  },
  es: {
    nav: [
      { href: "/es/who-we-are", label: "Quiénes Somos" },
      { href: "/es/im-new", label: "Soy Nuevo" },
      { href: "/es/life-groups", label: "Grupos" },
      { href: "/es/students", label: "Estudiantes" },
      { href: "/es/schools", label: "Escuelas" },
      { href: "/es/sermons", label: "Sermones" },
      { href: "/es/give", label: "Ofrendar" },
      { href: "/es/contact", label: "Contacto" },
    ],
    cta: "Planifica tu Visita",
    ctaHref: "/es/im-new#plan-your-visit",
    tagline: "Bonita Springs, FL",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skip: "Saltar al contenido principal",
    switchLanguage: "Cambiar a inglés",
  },
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const es = pathname === "/es" || pathname.startsWith("/es/");
  const t = es ? labels.es : labels.en;
  const home = es ? "/es" : "/";
  const switchHref = es
    ? pathname.replace(/^\/es/, "") || "/"
    : pathname === "/"
      ? "/es"
      : `/es${pathname}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      lang={es ? "es" : "en"}
      className={`fixed inset-x-0 top-0 z-50 bg-sand-50/90 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "py-2.5 shadow-sm shadow-sea-900/10" : "py-4"
      }`}
    >
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link
          href={home}
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt="New Life Church"
            width={720}
            height={346}
            priority
            className="h-11 w-auto sm:h-12"
          />
          <span
            aria-hidden="true"
            className="hidden h-8 w-px bg-sea-900/15 sm:max-xl:block"
          />
          <span className="hidden text-[0.65rem] font-semibold tracking-[0.22em] text-sage-600 uppercase sm:max-xl:block">
            {t.tagline}
          </span>
        </Link>

        <nav aria-label={t.navigation} className="hidden items-center gap-5 xl:flex">
          {t.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href
                  ? "text-gold-600"
                  : "text-sea-800 hover:text-gold-600"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={t.ctaHref}
            className="rounded-full bg-sea-700 px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-sea-800"
          >
            {t.cta}
          </Link>
          <Link
            href={switchHref}
            aria-label={t.switchLanguage}
            className="rounded-full border border-sea-200 px-3 py-1.5 text-xs font-bold tracking-wide text-sea-700 transition-colors hover:border-gold-500 hover:text-gold-600"
          >
            {es ? "EN" : "ES"}
          </Link>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <Link
            href={switchHref}
            aria-label={t.switchLanguage}
            onClick={() => setOpen(false)}
            className="flex h-11 min-w-11 items-center justify-center rounded-full border border-sea-200 px-3 text-xs font-bold tracking-wide text-sea-700"
          >
            {es ? "EN" : "ES"}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full text-sea-900 transition-colors hover:bg-sea-100"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label={t.navigation}
          className="border-t border-sea-100 bg-sand-50 px-5 py-4 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {t.nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-medium text-sea-900 hover:bg-sea-50"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={t.ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-sea-700 px-4 py-2.5 text-center font-semibold text-white"
            >
              {t.cta}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
