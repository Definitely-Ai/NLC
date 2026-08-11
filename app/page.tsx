import Link from "next/link";

const ministries = [
  {
    title: "NLC Kids",
    text: "A safe, fun place where kids discover Jesus at their level — every Sunday during worship and Life Groups.",
    icon: "M12 3l2.1 4.6 5 .6-3.7 3.4 1 4.9L12 14l-4.4 2.5 1-4.9L4.9 8.2l5-.6L12 3z",
  },
  {
    title: "Student Life",
    text: "Middle and high schoolers growing in faith and friendship, led by leaders who genuinely care.",
    icon: "M4 19V6a2 2 0 012-2h12a2 2 0 012 2v13M4 19h16M9 8h6M9 12h6",
  },
  {
    title: "Women's Ministry",
    text: "Bible study, prayer, and real community — women encouraging women in every season of life.",
    icon: "M12 21C7 17 3 13.4 3 9.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 2.5C21 13.4 17 17 12 21z",
  },
  {
    title: "Men's Ministry",
    text: "Iron sharpening iron. Men gathering around the Word, breakfast, and honest conversation.",
    icon: "M6 20v-2a6 6 0 0112 0v2M12 4a4 4 0 100 8 4 4 0 000-8z",
  },
  {
    title: "Adult Life Groups",
    text: "Sundays at 11:15 AM — where the sermon becomes a conversation and rows become relationships.",
    icon: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M16 4a4 4 0 11-8 0M8 4a4 4 0 018 0",
  },
  {
    title: "Worship & Music",
    text: "Christ-centered worship led by Pastor Rick Futch and a team that loves pointing people to Jesus.",
    icon: "M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60rem 36rem at 88% -12%, #a7c7b0 0%, transparent 60%), radial-gradient(48rem 30rem at -8% 115%, #ecd9a9 0%, transparent 58%), radial-gradient(70rem 44rem at 50% 120%, #c2dad6 0%, transparent 55%), linear-gradient(180deg, #e0edea 0%, #f4f1e9 100%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-mark.png"
          alt=""
          aria-hidden="true"
          className="animate-float absolute right-[-4rem] top-1/2 hidden w-[26rem] -translate-y-1/2 opacity-[0.14] lg:block"
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-20">
          <p className="animate-fade-up text-xs font-semibold tracking-[0.22em] text-sage-600 uppercase">
            New Life Church · Bonita Springs, Florida
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-semibold text-sea-900 sm:text-7xl">
            We Love{" "}
            <span className="text-sage-600">Bonita</span>
            <span className="text-gold-500">.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-sea-800/80">
            We exist to make disciples of Jesus Christ in Bonita and beyond —
            loving God wholeheartedly, learning His Word faithfully, and living
            for His glory every day.
          </p>
          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/im-new"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/sermons"
              className="rounded-full border border-sea-300 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              Watch a Sermon
            </Link>
          </div>

          <div className="animate-fade-up delay-300 mt-14 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-sea-100 bg-white/80 px-6 py-4 shadow-sm backdrop-blur-sm">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Sundays
              </p>
              <p className="mt-0.5 font-display text-xl text-sea-900">
                Worship 10:00 AM · Life Groups 11:15 AM
              </p>
            </div>
            <div className="hidden h-10 w-px bg-sea-100 sm:block" />
            <p className="text-sm text-sea-800/70">
              3971 Via Del Rey, Bonita Springs, FL
            </p>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="overflow-hidden bg-gold-500 py-3" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center">
              {[
                "We Love Bonita",
                "Sundays · 10:00 AM",
                "Come as you are",
                "The coffee's ready",
                "Kids love it here",
                "We'll save you a seat",
              ].map((m) => (
                <span
                  key={m}
                  className="flex items-center font-display text-lg font-semibold text-sea-950"
                >
                  <span className="px-6">{m}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-sea-900/60">
                    <path d="M12 2c1 5 4 8 10 10-6 2-9 5-10 10-1-5-4-8-10-10 6-2 9-5 10-10z" />
                  </svg>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-sea-900 sm:text-5xl">
              Disciples of Jesus, in Bonita and beyond.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sea-800/80">
              &ldquo;Him we proclaim, warning everyone and teaching everyone
              with all wisdom, that we may present everyone mature in
              Christ.&rdquo;
              <span className="mt-1 block font-display text-sea-600 italic">
                — Colossians 1:28
              </span>
            </p>
            <p className="mt-5 leading-relaxed text-sea-800/80">
              Everything we do flows from that one mission. Whether it&apos;s
              Sunday worship, a Life Group around a table, or serving our
              neighbors across Bonita Springs — we&apos;re here to help people
              know Jesus and grow to be like Him.
            </p>
            <Link
              href="/who-we-are"
              className="mt-7 inline-block font-semibold text-gold-600 hover:text-gold-500"
            >
              Meet our church →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            {[
              ["Love God", "wholeheartedly — worship that centers on Christ, not us."],
              ["Learn His Word", "faithfully — verse by verse, Sunday by Sunday."],
              ["Live for His Glory", "every day — at home, at work, across Bonita."],
            ].map(([t, d], i) => (
              <div
                key={t}
                className={`rounded-2xl p-6 shadow-sm ${["bg-sea-100","bg-gold-100","bg-sage-100"][i]} ${
                  i === 1 ? "sm:translate-x-6" : ""
                }`}
              >
                <p className="font-display text-2xl font-semibold text-sea-800">
                  {t}
                </p>
                <p className="mt-1.5 text-sea-800/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Ministries
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              A place for every person, every age.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m) => (
              <div
                key={m.title}
                className="group rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sea-100 text-sea-700 transition-colors group-hover:bg-gold-500 group-hover:text-sea-950">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={m.icon} />
                  </svg>
                </div>
                <p className="mt-5 font-display text-xl font-semibold text-sea-900">
                  {m.title}
                </p>
                <p className="mt-2 leading-relaxed text-sea-800/70">{m.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sea-800/70">
            We also gladly partner with{" "}
            <span className="font-semibold text-sea-900">
              Bonita Springs Academy
            </span>{" "}
            and{" "}
            <span className="font-semibold text-sea-900">
              Grace Classical Academy
            </span>
            .
          </p>
        </div>
      </section>

      {/* Pastor quote */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="overflow-hidden rounded-3xl bg-sea-900 px-8 py-14 text-center sm:px-16">
          <p className="mx-auto max-w-3xl font-display text-3xl leading-snug text-sand-50 sm:text-4xl">
            &ldquo;Church isn&apos;t a building you visit — it&apos;s a family
            you belong to. Come as you are. We&apos;ll save you a seat.&rdquo;
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/james.jpg" alt="Pastor James Julian" className="h-14 w-14 rounded-full border-2 border-gold-500 object-cover object-top" />
            <p className="font-display text-sage-300 italic">
              Pastor James Julian · Senior Pastor
            </p>
          </div>
          <Link
            href="/who-we-are"
            className="mt-8 inline-block rounded-full bg-sand-50 px-7 py-3 font-semibold text-sea-900 transition-transform hover:scale-105"
          >
            Meet Our Pastors
          </Link>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-sage-100 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              This Sunday
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Your first visit, made easy.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                ["10:00 AM", "Worship — singing, prayer, and Bible teaching (about 75 minutes)."],
                ["11:15 AM", "Life Groups — coffee in hand, Bible open, real conversation."],
                ["Come as you are", "Flip-flops or Sunday best — you'll fit right in either way."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-bold text-white">
                    ✓
                  </span>
                  <p className="text-sea-800/80">
                    <span className="font-semibold text-sea-900">{t}</span> — {d}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/im-new"
              className="mt-8 inline-block rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              What to Expect
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg shadow-sea-900/10">
            <iframe
              title="Map to New Life Church, 3971 Via Del Rey, Bonita Springs FL"
              src="https://www.google.com/maps?q=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134&output=embed"
              className="h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
