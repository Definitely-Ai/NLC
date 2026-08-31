"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DirectionsLink from "./DirectionsLink";

const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/nlcbonita",
    path: "M13.5 21v-7h2.5l.5-3h-3V9.1c0-.9.3-1.6 1.7-1.6H17V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4 1.5-4 4.1V11H8v3h2.5v7h3z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nlcbonita",
    path: "M12 8.7a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm0 5.4a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2zm4.2-5.5a.8.8 0 11-1.6 0 .8.8 0 011.6 0zM12 6.4c1.8 0 2 0 2.7.1 1.9.1 2.8 1 2.9 2.9 0 .7.1.9.1 2.6s0 2-.1 2.7c-.1 1.9-1 2.8-2.9 2.9-.7 0-.9.1-2.7.1s-2 0-2.7-.1c-1.9-.1-2.8-1-2.9-2.9 0-.7-.1-.9-.1-2.7s0-2 .1-2.6c.1-1.9 1-2.8 2.9-2.9.7-.1.9-.1 2.7-.1zM12 5c-1.9 0-2.1 0-2.8.1-2.5.1-3.9 1.5-4 4C5 9.8 5 10 5 12s0 2.2.1 2.9c.1 2.5 1.5 3.9 4 4 .7.1.9.1 2.9.1s2.2 0 2.9-.1c2.5-.1 3.9-1.5 4-4 .1-.7.1-.9.1-2.9s0-2.2-.1-2.9c-.1-2.5-1.5-3.9-4-4C14.2 5 14 5 12 5z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@NLCBonita",
    path: "M21.6 8.2a2.4 2.4 0 00-1.7-1.7C18.4 6 12 6 12 6s-6.4 0-7.9.4a2.4 2.4 0 00-1.7 1.8C2 9.7 2 12.9 2 12.9s0 3.1.4 4.6a2.4 2.4 0 001.7 1.7c1.5.5 7.9.5 7.9.5s6.4 0 7.9-.4a2.4 2.4 0 001.7-1.7c.4-1.5.4-4.7.4-4.7s0-3.1-.4-4.7zM10 15.6V10.1l5.3 2.8-5.3 2.7z",
  },
];

const labels = {
  en: {
    mission:
      "Making disciples of Jesus Christ in Bonita and beyond — helping people love God wholeheartedly, learn His Word faithfully, and live for His glory every day.",
    sundays: "Sundays",
    worship: "Worship — 11:00 AM",
    groups: "Life Groups — 9:45 AM",
    office: "Office Hours",
    officeHours: "Mon–Thu, 9 AM – 4 PM",
    visit: "Visit Us",
    directions: "Get directions",
    give: "Give",
    contact: "Contact",
    giveHref: "/give",
    contactHref: "/contact",
  },
  es: {
    mission:
      "Haciendo discípulos de Jesucristo en Bonita y más allá — ayudando a las personas a amar a Dios de todo corazón, aprender Su Palabra fielmente y vivir para Su gloria cada día.",
    sundays: "Domingos",
    worship: "Adoración — 11:00 AM",
    groups: "Life Groups — 9:45 AM",
    office: "Horario de Oficina",
    officeHours: "Lun–Jue, 9 AM – 4 PM",
    visit: "Visítanos",
    directions: "Cómo llegar",
    give: "Ofrendar",
    contact: "Contacto",
    giveHref: "/es/give",
    contactHref: "/es/contact",
  },
};

export default function Footer() {
  const pathname = usePathname();
  const es = pathname === "/es" || pathname.startsWith("/es/");
  const t = es ? labels.es : labels.en;

  return (
    <footer lang={es ? "es" : "en"} className="bg-sea-900 text-sand-100">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 *:min-w-0 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-3">
                <Image
                  src="/logo.png"
                  alt="New Life Church"
                  width={720}
                  height={346}
                  className="h-11 w-auto"
                />
              </span>
              <span className="font-display text-lg text-sage-300 italic">
                We Love Bonita.
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-100/70">
              {t.mission}
            </p>
            <div className="mt-5 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-sea-800 text-sand-100 transition-colors hover:bg-gold-500 hover:text-sea-950"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
              {t.sundays}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-sand-100/80">
              <li>{t.groups}</li>
              <li>{t.worship}</li>
            </ul>
            <p className="mt-6 text-xs font-semibold tracking-widest text-gold-300 uppercase">
              {t.office}
            </p>
            <p className="mt-3 text-sm text-sand-100/80">{t.officeHours}</p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
              {t.visit}
            </p>
            <address className="mt-3 text-sm text-sand-100/80 not-italic">
              <DirectionsLink
                label={t.directions}
                className="transition-colors hover:text-gold-300"
              >
                3971 Via Del Rey
                <br />
                Bonita Springs, FL 34134
                <span className="mt-1 block text-xs font-semibold tracking-widest text-gold-300 uppercase">
                  {t.directions} →
                </span>
              </DirectionsLink>
            </address>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="tel:+12399922952" className="hover:text-gold-300">
                  (239) 992-2952
                </a>
              </li>
              <li>
                <a
                  href="mailto:communications@nlcbonita.com"
                  className="break-words hover:text-gold-300"
                >
                  communications@nlcbonita.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sea-800 pt-6 text-xs text-sand-100/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} New Life Church of Bonita Springs ·{" "}
            {es ? "Sitio web donado con" : "Website donated with"}{" "}
            <span className="text-gold-400">♥</span>{" "}
            {es ? "por" : "by"}{" "}
            <a
              href="https://aidreambuilders.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sand-100/80 hover:text-gold-300"
            >
              aidreambuilders.com
            </a>
          </p>
          <div className="flex gap-5">
            <Link href={t.giveHref} className="hover:text-sand-100">
              {t.give}
            </Link>
            <Link href={t.contactHref} className="hover:text-sand-100">
              {t.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
