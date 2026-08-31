import Image from "next/image";
import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../components/BrandIcon";
import PageHero from "../components/PageHero";
import { busMinistry, groupSignupForm, wednesdayDinner } from "../lib/groups";
import { createPageMetadata } from "../lib/metadata";
import amandaPhoto from "../../public/team/amanda.jpg";
import jamesPhoto from "../../public/team/james.jpg";
import rickPhoto from "../../public/team/rick.jpg";

export const metadata = createPageMetadata({
  title: "Plan Your Visit",
  description:
    "Planning your first visit? Church near me in Bonita Springs, FL — Sunday Life Groups 9:45 AM, Worship 11:00 AM, what to expect and what to wear. 3971 Via Del Rey, (239) 992-2952.",
  path: "/im-new",
  locale: "en",
});

const MAPS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=3971+Via+Del+Rey%2C+Bonita+Springs%2C+FL+34134";

/** The morning in the order you'll actually live it. */
const arrival: { when: string; title: string; text: string; icon: BrandIconName }[] = [
  {
    when: "First things first",
    title: "Pull in and park",
    text: "Free parking on-site at 3971 Via Del Rey. Greeters are at the entrance, and they would rather over-explain than watch you wander — ask them anything.",
    icon: "location",
  },
  {
    when: "9:45 – 10:30 AM",
    title: "Life Groups",
    text: "Coffee, conversation and Bible study in smaller rooms, sorted by season of life. Groups come before the service, not after — and skipping your first week is completely fine.",
    icon: "groups",
  },
  {
    when: "11:00 AM",
    title: "Worship Service",
    text: "About 75 minutes: music centred on Christ, prayer, and a faithful verse-by-verse sermon. No gimmicks, and nobody will ask you to stand up, raise your hand, or give money.",
    icon: "worship",
  },
];

const faces = [
  {
    name: "James Julian",
    role: "Senior Pastor",
    photo: jamesPhoto,
    line: "Preaches verse by verse on Sunday mornings.",
  },
  {
    name: "Rick Futch",
    role: "Associate Pastor · Worship & Next Gen",
    photo: rickPhoto,
    line: "Leads worship, and everything for students and kids.",
  },
  {
    name: "Amanda",
    role: "Office Administrator · Pastoral Ministry Team",
    photo: amandaPhoto,
    line: "If you call the office Monday through Thursday, Amanda is who you'll talk to.",
  },
];

const wednesday = [
  { time: "6:00 – 6:30 PM", label: "Dinner in the gym", note: "Everyone eats, nobody cooks" },
  { time: "6:00 PM", label: "Life Groups", note: "Adults" },
  { time: "6:00 PM", label: "Student Life", note: "6th – 12th grade" },
  { time: "6:00 – 8:00 PM", label: "Kidz Klub", note: "K – 5th grade" },
];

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
    q: "Do I have to come to a group first?",
    a: "Not at all. Groups run 9:45 to 10:30 AM and worship begins at 11:00 — come to one, or both, or start with whichever feels easier. Plenty of people do groups for the first time months after their first service.",
  },
  {
    q: "What about my kids?",
    a: "Kidz Life offers a safe, joyful environment where children learn about Jesus at their level. Friendly volunteers will help you check in — arrive a few minutes early on your first visit.",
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
  {
    q: "What happens on Wednesday nights?",
    a: "A family-friendly dinner in the gym runs 6:00–6:30 PM, then everyone scatters: Life Groups for adults at 6:00 PM, Student Life (6th–12th) at 6:00 PM, and Kidz Klub (K–5th) 6:00–8:00 PM. The church buses K–12 students across Bonita on Wednesday nights — call (239) 992-2952 for pickup. Come hungry and bring the whole family.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en-US",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://nlc-rust.vercel.app/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "I'm New",
      item: "https://nlc-rust.vercel.app/im-new",
    },
  ],
};

export default function ImNew() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="I'm New"
        title="We'll save you a seat."
        subtitle="Walking into a new church can feel intimidating. It shouldn't. Here's exactly what to expect on your first Sunday at New Life."
      />

      {/* How the morning goes, next to everything you need to get here. */}
      <section id="plan-your-visit" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Your first Sunday
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-sea-900">
              Here&apos;s how the morning goes.
            </h2>
            <ol className="mt-10">
              {arrival.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sea-100 bg-white shadow-sm">
                      <BrandIcon name={step.icon} size={26} />
                    </span>
                    {i < arrival.length - 1 && (
                      <span className="my-2 w-0.5 flex-1 rounded-full bg-gold-300" />
                    )}
                  </div>
                  <div className={i < arrival.length - 1 ? "pb-9" : ""}>
                    <p className="font-display text-xl font-semibold text-gold-700">
                      {step.when}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-sea-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-sea-800/75">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-sea-100 bg-sea-100 p-8 shadow-sm sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-sea-900">
              Everything you need to get here
            </h3>
            <dl className="mt-7 space-y-6">
              <div className="flex gap-4">
                <BrandIcon name="location" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    3971 Via Del Rey
                    <br />
                    Bonita Springs, FL 34134
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <BrandIcon name="clock" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    Sundays
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    Life Groups 9:45 – 10:30 AM
                    <br />
                    Worship 11:00 AM
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <BrandIcon name="phone" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    Questions before you come
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    <a className="hover:text-gold-700" href="tel:+12399922952">
                      (239) 992-2952
                    </a>
                    <br />
                    <span className="text-sm text-sea-800/75">
                      Office open Mon – Thu, 9 AM – 4 PM
                    </span>
                  </dd>
                </div>
              </div>
            </dl>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Faces, so nobody arrives wondering who to look for. */}
      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Familiar faces
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              You&apos;ll be met by people, not a process.
            </h2>
            <p className="mt-4 leading-relaxed text-sea-800/75">
              Zacchaeus climbed a tree because nobody made room for him. We would
              rather learn your name. Here are a few of the people you&apos;re
              likely to meet on a Sunday morning.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {faces.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
              >
                <Image
                  src={p.photo}
                  alt={p.name}
                  placeholder="blur"
                  sizes="80px"
                  className="h-20 w-20 rounded-full border-2 border-gold-500 object-cover object-top"
                />
                <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-600">{p.role}</p>
                <p className="mt-3 leading-relaxed text-sea-800/75">{p.line}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-sea-200 bg-sand-50 p-7">
            <p className="leading-relaxed text-sea-900">
              <span className="font-semibold">
                You will not be singled out.
              </span>{" "}
              No standing up, no raising your hand, no being asked for money on
              your way in. Come, sit, listen — that is genuinely the whole ask.
            </p>
          </div>
        </div>
      </section>

      {/* Families need to know where the kids go before they walk in. */}
      <section className="bg-sage-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Bringing the family
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Your kids have a room before you arrive.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr]">
            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-100 bg-sand-50 shadow-sm">
                <BrandIcon name="kids" size={28} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                Kidz Life
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-600">
                K – 5th grade
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/75">
                Bible stories at their level, songs with motions, and volunteers
                who learn their names in week one. Check in at the kids desk and
                a leader will walk you to the right room.
              </p>
            </div>

            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-100 bg-sand-50 shadow-sm">
                <BrandIcon name="students" size={28} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                Student Life
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-600">
                6th – 12th grade
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/75">
                Real questions, loud worship and food, led by people who take
                both the Bible and teenagers seriously. Sunday mornings and again
                Wednesday nights.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-sm">
              {/* Students on the Puebla mission trip — the wall behind them reads Matthew 5:16. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/groups/student-life.jpg"
                alt="New Life students on a mission trip"
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
              <p className="p-6 leading-relaxed text-sea-800/75">
                Every volunteer is background-checked, every time. Arrive a few
                minutes early on your first visit and we&apos;ll get you sorted
                without the scramble.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm sm:p-8">
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Wednesday nights
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {wednesdayDinner.en.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">
                {wednesdayDinner.en.text}
              </p>
              <ul className="mt-6 divide-y divide-sea-100 border-t border-sea-100">
                {wednesday.map((w) => (
                  <li
                    key={w.label}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3"
                  >
                    <span className="w-32 shrink-0 font-semibold text-sea-900">
                      {w.time}
                    </span>
                    <span className="text-sea-900">{w.label}</span>
                    <span className="text-sm text-sea-800/60">{w.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-2xl bg-sea-900 p-7 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-sand-50">
                {busMinistry.en.title}
              </h3>
              <p className="mt-3 leading-relaxed text-sand-100/80">
                {busMinistry.en.text}
              </p>
              <p className="mt-5 font-semibold text-gold-300">
                {busMinistry.en.cta}
              </p>
              <div className="mt-auto pt-7">
                <a
                  href="tel:+12399922952"
                  className="inline-flex rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
                >
                  Call About Pickup
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/life-groups"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              See Every Group
            </Link>
            <a
              href={groupSignupForm.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-sea-700/30 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:bg-white"
            >
              {groupSignupForm.en.cta}
            </a>
          </div>
        </div>
      </section>

      {/* The questions people actually ask before a first visit. */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Before you ask
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
            Common questions
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-100 font-display text-sm font-semibold text-gold-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-sea-900">
                    {f.q}
                  </h3>
                  <p className="mt-2 leading-relaxed text-sea-800/75">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl bg-sea-900 px-8 py-14 text-center sm:px-16">
          <h2 className="font-display text-3xl font-semibold text-sand-50">
            Still have questions?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Call us at (239) 992-2952 or send a note — we&apos;d love to help you
            take the first step. And if you&apos;d rather just turn up on Sunday
            with no warning at all, that works too.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
            >
              Get in Touch
            </Link>
            <a
              href="tel:+12399922952"
              className="rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
            >
              Call (239) 992-2952
            </a>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
