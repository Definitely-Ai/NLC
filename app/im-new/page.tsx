import Link from "next/link";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "I'm New",
  description:
    "Planning your first visit to New Life Church Bonita Springs? Here's everything you need to know — service times, what to expect, kids programs, and directions.",
  path: "/im-new",
  locale: "en",
});

const faqs = [
  {
    q: "What should I wear?",
    a: "Scripture says God looks at the heart, not the outfit (1 Samuel 16:7) — and we follow His lead. Any given Sunday you'll see flip-flops next to Sunday best, and both are equally welcome. This is Florida; even John the Baptist would've dressed for the humidity.",
  },
  {
    q: "What's the service like?",
    a: "About 75 minutes: worship music that centers on Christ, prayer, and a faithful, verse-by-verse sermon from the Bible. No pressure, no gimmicks.",
  },
  {
    q: "What about my kids?",
    a: "Kids Life offers a safe, joyful environment where children learn about Jesus at their level. Friendly volunteers will help you check in — arrive a few minutes early on your first visit.",
  },
  {
    q: "Will I be singled out?",
    a: "Never. We won't ask you to stand up, raise your hand, or give money. Just relax and see what New Life is like.",
  },
  {
    q: "Where do I park?",
    a: "Plenty of free parking on-site at 3971 Via Del Rey. Look for our greeters at the entrance — they'll point you anywhere you need to go.",
  },
  {
    q: "What are Life Groups?",
    a: "Before worship, from 9:45 to 10:30 AM, we break into groups for coffee, conversation, and deeper Bible study — and we do it again Wednesday nights at 6. It's the best way to move from visiting to belonging.",
  },
];

export default function ImNew() {
  return (
    <>
      <PageHero
        kicker="I'm New"
        title="We'll save you a seat."
        subtitle="Walking into a new church can feel intimidating. It shouldn't. Here's exactly what to expect on your first Sunday at New Life."
      />

      <section id="plan-your-visit" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["9:45 AM", "Life Groups", "Grab a coffee and join a group for discussion and community. Done by 10:30."],
            ["11:00 AM", "Worship Service", "Music, prayer, and Bible teaching — about 75 minutes together."],
            ["Every Sunday", "3971 Via Del Rey", "Bonita Springs, FL 34134 — free parking, friendly greeters."],
          ].map(([time, title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-sea-100 bg-white p-7 text-center shadow-sm"
            >
              <p className="font-display text-3xl font-semibold text-sea-700">
                {time}
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-sea-900">
                {title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sea-800/75">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=3971+Via+Del+Rey%2C+Bonita+Springs%2C+FL+34134"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-sea-300 px-6 py-3 font-semibold text-sea-800 transition-colors hover:border-gold-500 hover:text-gold-600"
          >
            Get Directions
          </a>
        </div>

        <h2 className="mt-20 font-display text-3xl font-semibold text-sea-900">
          Common questions
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm"
            >
              <h3 className="font-display text-lg font-semibold text-sea-900">
                {f.q}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl bg-sea-900 px-8 py-12 text-center sm:px-16">
          <h2 className="font-display text-3xl font-semibold text-sand-50">
            Still have questions?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Call us at (239) 992-2952 or send a note — we&apos;d love to help
            you take the first step.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-block rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
