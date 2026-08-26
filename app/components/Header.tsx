"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { groupHref, groupsEn, groupsEs } from "../lib/groups";

/** Nav entries are either a plain link or a link with a dropdown of children. */
type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string; hint: string }[];
};

function groupMenu(locale: "en" | "es") {
  const source = locale === "es" ? groupsEs : groupsEn;
  return source.map((g) => ({
    href: groupHref(g, locale),
    label: g.name,
    hint: g.who,
  }));
}

const labels = {
  en: {
    nav: [
      { href: "/who-we-are", label: "Who We Are" },
      { href: "/im-new", label: "I'm New" },
      {
        href: "/life-groups",
        label: "Groups",
        children: [
          {
            href: "/life-groups",
            label: "All Life Groups",
            hint: "Find yours in two questions",
          },
          ...groupMenu("en"),
        ],
      },
      { href: "/events", label: "Events" },
      { href: "/schools", label: "Schools" },
      { href: "/sermons", label: "Sermons" },
      { href: "/give", label: "Give" },
      { href: "/contact", label: "Contact" },
    ] as NavItem[],
    cta: "Plan Your Visit",
    ctaHref: "/im-new#plan-your-visit",
    tagline: "Bonita Springs, FL",
    navigation: "Primary navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to main content",
    switchLanguage: "Cambiar a español",
    openSubmenu: "Show groups",
  },
  es: {
    nav: [
      { href: "/es/who-we-are", label: "Quiénes Somos" },
      { href: "/es/im-new", label: "Soy Nuevo" },
      {
        href: "/es/life-groups",
        label: "Grupos",
        children: [
          {
            href: "/es/life-groups",
            label: "Todos los Grupos de Vida",
            hint: "Encuentra el tuyo en dos preguntas",
          },
          ...groupMenu("es"),
        ],
      },
      { href: "/es/events", label: "Eventos" },
      { href: "/es/schools", label: "Escuelas" },
      { href: "/es/sermons", label: "Sermones" },
      { href: "/es/give", label: "Ofrendar" },
      { href: "/es/contact", label: "Contacto" },
    ] as NavItem[],
    cta: "Planifica tu Visita",
    ctaHref: "/es/im-new#plan-your-visit",
    tagline: "Bonita Springs, FL",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skip: "Saltar al contenido principal",
    switchLanguage: "Cambiar a inglés",
    openSubmenu: "Ver grupos",
  },
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** Which desktop dropdown is open, by href. */
  const [menu, setMenu] = useState<string | null>(null);
  /** Which mobile section is expanded, by href. */
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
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

  // Close the dropdown on Escape, or on a click anywhere outside the nav.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);

  const closeAll = () => {
    setMenu(null);
    setOpen(false);
    setMobileSection(null);
  };

  const isCurrent = (href: string) => pathname === href;
  const inSection = (item: NavItem) =>
    isCurrent(item.href) ||
    (item.children?.some((c) => pathname === c.href) ?? false) ||
    (item.href !== home && pathname.startsWith(`${item.href}/`));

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
          onClick={closeAll}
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

        <nav
          ref={navRef}
          aria-label={t.navigation}
          className="hidden items-center gap-5 xl:flex"
        >
          {t.nav.map((l) =>
            l.children ? (
              <div
                key={l.href}
                className="relative"
                onMouseEnter={() => setMenu(l.href)}
                onMouseLeave={() => setMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setMenu(menu === l.href ? null : l.href)}
                  aria-expanded={menu === l.href}
                  aria-haspopup="true"
                  aria-current={inSection(l) ? "page" : undefined}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    inSection(l)
                      ? "text-gold-600"
                      : "text-sea-800 hover:text-gold-600"
                  }`}
                >
                  {l.label}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`transition-transform ${menu === l.href ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {menu === l.href && (
                  <div className="absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-3">
                    <ul className="overflow-hidden rounded-2xl border border-sea-100 bg-white p-2 shadow-xl shadow-sea-900/10">
                      {l.children.map((c, i) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={closeAll}
                            aria-current={isCurrent(c.href) ? "page" : undefined}
                            className={`block rounded-xl px-4 py-2.5 transition-colors hover:bg-sea-50 ${
                              i === 0 ? "border-b border-sea-100 pb-3" : ""
                            }`}
                          >
                            <span
                              className={`block text-sm font-semibold ${
                                isCurrent(c.href) ? "text-gold-600" : "text-sea-900"
                              }`}
                            >
                              {c.label}
                            </span>
                            <span className="block text-xs text-sea-800/70">
                              {c.hint}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                onClick={closeAll}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isCurrent(l.href)
                    ? "text-gold-600"
                    : "text-sea-800 hover:text-gold-600"
                }`}
              >
                {l.label}
              </Link>
            ),
          )}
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
            onClick={closeAll}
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
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-sea-100 bg-sand-50 px-5 py-4 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {t.nav.map((l) =>
              l.children ? (
                <div key={l.href}>
                  <div className="flex items-center">
                    <Link
                      href={l.href}
                      aria-current={isCurrent(l.href) ? "page" : undefined}
                      onClick={closeAll}
                      className="flex-1 rounded-lg px-3 py-2.5 font-medium text-sea-900 hover:bg-sea-50"
                    >
                      {l.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSection(
                          mobileSection === l.href ? null : l.href,
                        )
                      }
                      aria-expanded={mobileSection === l.href}
                      aria-label={t.openSubmenu}
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-sea-800 hover:bg-sea-50"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={`transition-transform ${mobileSection === l.href ? "rotate-180" : ""}`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  {mobileSection === l.href && (
                    <ul className="mt-1 mb-2 ml-3 space-y-0.5 border-l-2 border-sea-100 pl-3">
                      {l.children.slice(1).map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={isCurrent(c.href) ? "page" : undefined}
                            onClick={closeAll}
                            className="block rounded-lg px-3 py-2.5 hover:bg-sea-50"
                          >
                            <span className="block text-sm font-semibold text-sea-900">
                              {c.label}
                            </span>
                            <span className="block text-xs text-sea-800/70">
                              {c.hint}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  onClick={closeAll}
                  className="rounded-lg px-3 py-2.5 font-medium text-sea-900 hover:bg-sea-50"
                >
                  {l.label}
                </Link>
              ),
            )}
            <Link
              href={t.ctaHref}
              onClick={closeAll}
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
