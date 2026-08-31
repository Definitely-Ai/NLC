import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../components/BrandIcon";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Student Life — Youth Group Bonita Springs",
  description:
    "Student Life is our student ministry for 6th–12th grade at New Life Church Bonita Springs. Meets Sundays 9:45–10:30 AM and Wednesdays 6 PM, with a K–12 bus across Bonita — call (239) 992-2952.",
  path: "/students",
  locale: "en",
});

const studentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalEvent",
      name: "Student Life — Sunday",
      description:
        "Student Life, New Life Church's ministry for 6th–12th grade students, meets Sundays during Life Groups.",
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
        byDay: "https://schema.org/Sunday",
        startTime: "09:45",
        endTime: "10:30",
      },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@id": "https://nlc-rust.vercel.app/#church" },
      organizer: { "@id": "https://nlc-rust.vercel.app/#church" },
      audience: {
        "@type": "Audience",
        audienceType: "6th–12th grade students",
      },
    },
    {
      "@type": "EducationalEvent",
      name: "Student Life — Wednesday",
      description:
        "Student Life meets Wednesday nights after a family-friendly dinner in the gym; a K–12 bus runs across Bonita for students who need a ride.",
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
        byDay: "https://schema.org/Wednesday",
        startTime: "18:00",
      },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@id": "https://nlc-rust.vercel.app/#church" },
      organizer: { "@id": "https://nlc-rust.vercel.app/#church" },
      audience: {
        "@type": "Audience",
        audienceType: "6th–12th grade students",
      },
    },
    {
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
          name: "Student Life",
          item: "https://nlc-rust.vercel.app/students",
        },
      ],
    },
  ],
};

const vibes: Array<{
  icon: BrandIconName;
  title: string;
  text: string;
}> = [
  {
    icon: "students",
    title: "Real Questions, Real Answers",
    text: "Job asked hard questions. Thomas doubted to Jesus' face. David wrote entire psalms complaining. Your questions are welcome here — we open the Bible and actually deal with them.",
  },
  {
    icon: "kids",
    title: "Food & Fun",
    text: "The early church met daily and ate together with glad hearts (Acts 2:46). We're just being biblical about the snacks. Games and tournaments included.",
  },
  {
    icon: "worship",
    title: "Loud Worship",
    text: "\"Praise Him with loud clashing cymbals\" — Psalm 150 said it, not us. Worship led by people who love the same music you do. Sing loud or nod along; both count.",
  },
  {
    icon: "groups",
    title: "Your People",
    text: "Iron sharpens iron (Proverbs 27:17). David had Jonathan, Paul had Timothy — nobody does faith alone. Real friends, leaders who know your name, no cliques.",
  },
];

const calendar = {
  kicker: "Fall 2026",
  title: "Mass × velocity = momentum.",
  intro:
    "Revolution: a spiritual revival among the students of Southwest Florida and beyond. Here is what is already on the calendar.",
  verse:
    "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith, and in purity.",
  verseRef: "1 Timothy 4:12, NIV",
  columns: [
    {
      heading: "Trips & retreats",
      tint: "bg-gold-100",
      items: [
        { date: "Nov 20 – 27, 2026", label: "Mission trip", detail: "Puebla, Mexico — whole church" },
        { date: "Feb 12 – 15, 2027", label: "Winter retreat", detail: "Camp Crosspoint, GA" },
        { date: "Jun 12 – 18, 2027", label: "Mission trip", detail: "Bayamón, Puerto Rico" },
        { date: "Jun 28, 2027", label: "Student Life Kids Camp", detail: "SEU, Lakeland, FL" },
      ],
    },
    {
      heading: "S.N.T. (Sunday Night Thang)",
      tint: "bg-sage-100",
      items: [
        { date: "Sep 6, 2026", label: "Lock-in" },
        { date: "Oct 4, 2026", label: "Messy games night" },
      ],
    },
    {
      heading: "Church-wide",
      tint: "bg-sea-100",
      items: [
        { date: "Sep 20, 2026", label: "Back-to-Church Sunday" },
        { date: "Oct 28, 2026", label: "Trunk-or-Treat" },
        { date: "Nov 17, 2026", label: "Thanksgiving banquet" },
        { date: "Dec 13, 2026", label: "Christmas program" },
        { date: "Dec 24, 2026", label: "Christmas Eve service" },
      ],
    },
  ],
  tbaHeading: "To be announced",
  tba: ["Mission trip fundraisers", "Guys' campout / girls' sleepover"],
  contactHeading: "Get in touch with Pastor Rick",
  contactRole: "Associate Pastor of Worship & Next Generation Ministries",
  contactEmail: "rick@rickfutch.com",
  contactPhone: "(615) 202-4580",
  contactTel: "+16152024580",
};

export default function Students() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50rem 30rem at 90% -10%, #faca78 0%, transparent 55%), radial-gradient(45rem 28rem at -5% 110%, #52AF82 0%, transparent 55%), linear-gradient(135deg, #093d47 0%, #0d6470 60%, #0f818a 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-36 pb-20">
          <p className="animate-fade-up text-sm font-bold tracking-[0.3em] text-gold-400 uppercase">
            Middle School + High School
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-6xl leading-[0.95] font-bold text-white sm:text-8xl">
            STUDENT
            <br />
            <span className="text-gold-500">LIFE.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-xl leading-relaxed text-sea-50/90">
            Faith, friends, and food — the early church figured that combo out
            in Acts 2. Sundays 9:45–10:30 AM and Wednesdays at 6 PM.
          </p>
          <p className="animate-fade-up delay-200 mt-3 max-w-xl text-base leading-relaxed text-sea-50/75">
            Student Life is New Life Church&apos;s ministry for 6th–12th grade
            students in Bonita Springs. It meets Sundays 9:45–10:30 AM during
            Life Groups and Wednesdays at 6:00 PM, and a church bus runs K–12
            students across Bonita on Wednesday nights.
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-4">
            <Link
              href="/im-new"
              className="rounded-full bg-gold-500 px-8 py-4 text-lg font-bold text-sea-950 shadow-lg shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
            >
              Come This Sunday
            </Link>
            <a
              href="https://www.instagram.com/nlc_bonita_students/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              Say Hi on Instagram
            </a>
            <a
              href="https://www.facebook.com/NLCBStudents"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              Follow on Facebook
            </a>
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


      {/* Wednesday nights: dinner first, and a bus if you need one */}
      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-gold-100 p-7">
            <p className="text-xs font-bold tracking-widest text-gold-700 uppercase">
              Wednesdays · 6:00 – 6:30 PM · The Gym
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sea-900">
              Dinner first — every Wednesday
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/80">
              A family-friendly dinner in the gym before groups break out.
              Students eat at 6, then head to Student Life.
            </p>
          </div>
          <div className="rounded-2xl bg-sea-900 p-7">
            <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
              Wednesdays · K–12th
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sand-50">
              Need a ride? We run a bus.
            </p>
            <p className="mt-2 leading-relaxed text-sand-100/80">
              New Life is proud to offer a bus ministry for K–12 students across
              Bonita on Wednesday nights. If getting here is the only thing
              standing in the way, it does not have to be.
            </p>
            <a
              href="tel:+12399922952"
              className="mt-4 inline-block font-semibold text-gold-300 hover:text-gold-200"
            >
              Call the church at (239) 992-2952 for pickup details.
            </a>
          </div>
        </div>
      </section>

      {/* What it's like */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          What it&apos;s actually like
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {vibes.map((v, i) => (
            <div
              key={v.title}
              className={`rounded-3xl p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                ["bg-sea-100", "bg-gold-100", "bg-sage-100", "bg-sand-100"][i]
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                <BrandIcon name={v.icon} size={29} />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-sea-900">
                {v.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Music */}
      <section className="bg-sea-900 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
            Press Play
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white">
            Make a joyful noise.
          </h2>
          <p className="mt-3 max-w-2xl text-sea-50/80">
            Psalm 100 says to make a joyful noise — it never said anything about
            keeping the volume down. Hillsong Young &amp; Free and Elevation
            Rhythm, always their newest releases.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-display text-xl font-semibold text-gold-300">
                Hillsong Young &amp; Free
              </p>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <iframe
                  title="Hillsong Young & Free — latest music"
                  src="https://www.youtube.com/embed/videoseries?list=UUaf7q8YEniBFuoIwxiLK5sw"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <p className="mb-3 font-display text-xl font-semibold text-gold-300">
                Elevation Rhythm
              </p>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <iframe
                  title="Elevation Rhythm — latest music"
                  src="https://www.youtube.com/embed/videoseries?list=UUQkkUENA70kTn495yEj6TwQ"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fall calendar */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
            {calendar.kicker}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-sea-900">
            {calendar.title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-sea-800/75">
            {calendar.intro}
          </p>

          <figure className="mt-8 max-w-2xl border-l-4 border-gold-500 pl-5">
            <blockquote className="font-display text-lg leading-relaxed text-sea-800 italic">
              &ldquo;{calendar.verse}&rdquo;
            </blockquote>
            <figcaption className="mt-2 text-sm font-semibold text-sage-700">
              {calendar.verseRef}
            </figcaption>
          </figure>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {calendar.columns.map((col) => (
              <div
                key={col.heading}
                className={`rounded-2xl p-7 shadow-sm ${col.tint}`}
              >
                <h3 className="font-display text-xl font-semibold text-sea-900">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-4">
                  {col.items.map((item) => (
                    <li key={item.date + item.label}>
                      <p className="text-xs font-bold tracking-widest text-gold-700 uppercase">
                        {item.date}
                      </p>
                      <p className="font-semibold text-sea-900">{item.label}</p>
                      {"detail" in item && item.detail && (
                        <p className="text-sm text-sea-800/75">{item.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl border border-dashed border-sea-300 bg-white/60 p-7">
              <h3 className="font-display text-xl font-semibold text-sea-900">
                {calendar.tbaHeading}
              </h3>
              <ul className="mt-3 space-y-2 text-sea-800/75">
                {calendar.tba.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-sea-900 p-7">
              <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
                {calendar.contactHeading}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sand-50">
                Pastor Rick Futch
              </p>
              <p className="mt-1 text-sm text-sand-100/70">
                {calendar.contactRole}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a
                  href={`mailto:${calendar.contactEmail}`}
                  className="font-semibold text-gold-300 hover:text-gold-200"
                >
                  {calendar.contactEmail}
                </a>
                <a
                  href={`tel:${calendar.contactTel}`}
                  className="font-semibold text-gold-300 hover:text-gold-200"
                >
                  {calendar.contactPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parents + CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
              For Parents
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-sea-900">
              Safe, screened, and Scripture-first.
            </h3>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Student Life is led by Pastor Rick Futch and a team of
              background-checked leaders who love your kids and take the Bible
              seriously. Students meet Sundays 9:45–10:30 AM during Life Groups, and again Wednesday nights at 6.
              Questions? Call us at{" "}
              <a href="tel:+12399922952" className="font-semibold text-gold-600">
                (239) 992-2952
              </a>
              .
            </p>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-sea-700 to-sea-900 p-9 text-center">
            <p className="font-display text-3xl font-bold text-white">
              First time? Just show up.
            </p>
            <p className="mt-3 text-sea-50/85">
              The fishermen dropped their nets with less notice (Matthew 4:20).
              Sundays · 9:45–10:30 AM · Wednesdays · 6:00 PM · 3971 Via Del Rey.
            </p>
            <Link
              href="/im-new"
              className="mx-auto mt-6 w-fit rounded-full bg-gold-500 px-8 py-3.5 font-bold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
            >
              What to Expect
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
