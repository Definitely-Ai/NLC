"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/im-new", label: "I'm New" },
  { href: "/life-groups", label: "Life Groups" },
  { href: "/sermons", label: "Sermons" },
  { href: "/give", label: "Give" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const dark = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        dark
          ? "bg-transparent py-5"
          : "bg-sand-50/90 shadow-sm shadow-sea-900/5 backdrop-blur-md py-3"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-lg font-semibold transition-colors ${
              dark ? "bg-sand-50 text-sea-800" : "bg-sea-700 text-sand-50"
            }`}
          >
            N
          </span>
          <span
            className={`font-display text-lg font-semibold tracking-tight transition-colors ${
              dark ? "text-sand-50" : "text-sea-900"
            }`}
          >
            New Life Church
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href
                  ? dark
                    ? "text-sand-200"
                    : "text-coral-600"
                  : dark
                    ? "text-sand-50/85 hover:text-sand-50"
                    : "text-sea-800 hover:text-coral-600"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/im-new#plan-your-visit"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-all hover:scale-105 ${
              dark
                ? "bg-sand-50 text-sea-800"
                : "bg-coral-500 text-white hover:bg-coral-600"
            }`}
          >
            Plan Your Visit
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className={`md:hidden ${dark ? "text-sand-50" : "text-sea-900"}`}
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

      {open && (
        <nav className="border-t border-sea-100 bg-sand-50 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2.5 font-medium text-sea-900 hover:bg-sea-50"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/im-new#plan-your-visit"
              className="mt-2 rounded-full bg-coral-500 px-4 py-2.5 text-center font-semibold text-white"
            >
              Plan Your Visit
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
