import Link from "next/link";
import BrandIcon from "./BrandIcon";
import GroupCover from "./GroupCover";
import { groupSignupForm, type Group } from "../lib/groups";

export const groupDetailLabelsEn = {
  kicker: "Life Groups",
  back: "← All groups",
  when: "When it meets",
  whoFor: "Who it's for",
  where: "Meets in",
  address: "Address",
  about: "About this group",
  expect: "What a first visit looks like",
  connect: "Let's connect",
  text: "Text",
  ctaTitle: "Come once. That's the whole ask.",
  ctaText:
    "Show up and ask anyone wearing a name tag — we'll walk you to the right room ourselves. Or send a note first and we'll have someone watching for you.",
  ask: "Ask a Question",
  plan: "Plan Your Visit",
  signUp: "Sign Up for a Group",
  other: "Other groups",
};

export type GroupDetailLabels = typeof groupDetailLabelsEn;

/** Shared by the English and Spanish group pages so the two can't drift. */
export default function GroupDetail({
  group,
  labels: t,
  locale = "en",
  otherGroups = [],
}: {
  group: Group;
  labels: GroupDetailLabels;
  locale?: "en" | "es";
  otherGroups?: { name: string; href: string; who: string }[];
}) {
  const hubHref = locale === "es" ? "/es/life-groups" : "/life-groups";
  const contactHref = locale === "es" ? "/es/contact" : "/contact";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-0">
        <div className="absolute inset-0">
          <GroupCover group={group} eager />
          <div className="absolute inset-0 bg-sea-950/70" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-16">
          <Link
            href={hubHref}
            className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase hover:text-gold-200"
          >
            {t.back}
          </Link>
          <p className="mt-6 text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
            {t.kicker} · {group.who}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-white sm:text-5xl">
            {group.name}
          </h1>
          {group.tagline && (
            <p className="mt-3 max-w-2xl font-display text-xl text-sand-100/90 italic">
              {group.tagline}
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            {group.times.map((time) => (
              <span
                key={time.label}
                className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm"
              >
                <BrandIcon name="clock" size={16} className="brightness-0 invert" />
                {time.label}
                {time.note && <span className="font-normal">· {time.note}</span>}
              </span>
            ))}
          </div>
        </div>
        <svg
          className="absolute bottom-[-1px] left-0 w-full text-sand-50"
          viewBox="0 0 1440 50"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0 30c120 14 300 22 480 17s360-20 540-22 300 12 420 19v6H0V30z" />
        </svg>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* Story */}
          <div>
            <h2 className="font-display text-2xl font-semibold text-sea-900">
              {t.about}
            </h2>
            {group.about.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="mt-4 leading-relaxed text-sea-800/80"
              >
                {p}
              </p>
            ))}

            {group.verse && (
              <p className="mt-6 border-l-4 border-gold-500 pl-5 font-display text-lg text-sea-800 italic">
                {group.verse}
              </p>
            )}

            {group.highlights && (
              <ul className="mt-7 flex flex-wrap gap-2">
                {group.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-full border border-sea-200 bg-sand-50 px-3.5 py-1.5 text-xs font-semibold text-sea-800"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {group.expect && (
              <div className="mt-10 rounded-3xl bg-sage-100 p-7">
                <h2 className="font-display text-2xl font-semibold text-sea-900">
                  {t.expect}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.expect.map((e) => (
                    <li key={e} className="flex gap-3 text-sea-800/80">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold-500"
                      />
                      <span className="leading-relaxed">{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Facts rail */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-sea-100 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                {t.whoFor}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {group.who}
              </p>

              <p className="mt-6 text-xs font-semibold tracking-widest text-gold-600 uppercase">
                {t.when}
              </p>
              <ul className="mt-2 space-y-3">
                {group.times.map((time) => (
                  <li key={time.label}>
                    <p className="font-semibold text-sea-900">{time.label}</p>
                    {time.note && (
                      <p className="text-sm text-sea-800/75">{time.note}</p>
                    )}
                    {time.where && (
                      <p className="flex items-center gap-1.5 text-sm text-sea-800/75">
                        <BrandIcon name="location" size={15} />
                        {t.where} {time.where}
                      </p>
                    )}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs font-semibold tracking-widest text-gold-600 uppercase">
                {t.address}
              </p>
              <address className="mt-2 text-sm text-sea-800/80 not-italic">
                3971 Via Del Rey
                <br />
                Bonita Springs, FL 34134
              </address>
            </div>

            {(group.contacts || group.socials) && (
              <div className="rounded-2xl bg-sea-900 p-6">
                <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
                  {t.connect}
                </p>
                {group.contacts && (
                  <ul className="mt-3 space-y-2">
                    {group.contacts.map((c) => (
                      <li key={c.phone}>
                        <a
                          href={`tel:+1${c.phone.replace(/\D/g, "")}`}
                          className="font-semibold text-sand-50 hover:text-gold-300"
                        >
                          {t.text} {c.name} · {c.phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {group.socials && (
                  <ul className="mt-3 space-y-2">
                    {group.socials.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-gold-300 hover:text-gold-200"
                        >
                          {s.label} →
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {otherGroups.length > 0 && (
              <div className="rounded-2xl border border-sea-100 bg-sand-50 p-6">
                <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                  {t.other}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {otherGroups.map((o) => (
                    <li key={o.href}>
                      <Link
                        href={o.href}
                        className="font-semibold text-sea-900 hover:text-gold-700"
                      >
                        {o.name}
                      </Link>
                      <span className="block text-sm text-sea-800/70">
                        {o.who}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* CTA */}
        <div className="mt-14 grid gap-5 rounded-3xl bg-sea-900 p-8 sm:grid-cols-[1.6fr_1fr] sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold text-sand-50">
              {t.ctaTitle}
            </p>
            <p className="mt-3 text-sand-100/80">{t.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <a
              href={groupSignupForm.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              {t.signUp}
            </a>
            <Link
              href={contactHref}
              className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.ask}
            </Link>

          </div>
        </div>
      </section>
    </>
  );
}
