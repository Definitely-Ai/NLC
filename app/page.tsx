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
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-sea-950">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80rem 40rem at 80% -10%, #29666b 0%, transparent 55%), radial-gradient(60rem 40rem at 10% 110%, #235257 0%, transparent 55%), linear-gradient(180deg, #0a1a1c 0%, #12292c 100%)",
          }}
        />
        <svg
          className="absolute right-[-10%] top-[-20%] h-[70rem] w-[70rem] opacity-[0.07]"
          viewBox="0 0 100 100"
          fill="none"
          stroke="#f5eede"
          strokeWidth="0.4"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx="50" cy="50" r={8 + i * 4} />
          ))}
        </svg>

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-24">
          <p className="animate-fade-up font-display text-lg text-sea-300 italic">
            New Life Church · Bonita Springs, Florida
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-semibold text-sand-50 sm:text-7xl">
            We Love{" "}
            <span className="text-coral-400">Bonita.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-sand-100/85">
            We exist to make disciples of Jesus Christ in Bonita and beyond —
            loving God wholeheartedly, learning His Word faithfully, and living
            for His glory every day.
          </p>
          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/im-new"
              className="rounded-full bg-coral-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-coral-500/25 transition-all hover:scale-105 hover:bg-coral-600"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/sermons"
              className="rounded-full border border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sand-50/10"
            >
              Watch a Sermon
            </Link>
          </div>

          <div className="animate-fade-up delay-300 mt-14 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-sand-100/15 bg-sand-50/5 px-6 py-4 backdrop-blur-sm">
            <div>
              <p className="text-xs font-semibold tracking-widest text-sea-300 uppercase">
                Sundays
              </p>
              <p className="mt-0.5 font-display text-xl text-sand-50">
                Worship 10:00 AM · Life Groups 11:15 AM
              </p>
            </div>
            <div className="hidden h-10 w-px bg-sand-100/15 sm:block" />
            <p className="text-sm text-sand-100/75">
              3971 Via Del Rey, Bonita Springs, FL
            </p>
          </div>
        </div>

        <svg
          className="absolute bottom-[-1px] left-0 w-full text-sand-50"
          viewBox="0 0 1440 80"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0 48c120 22 300 34 480 26s360-32 540-34 300 18 420 30v10H0V48z" />
        </svg>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-coral-600 uppercase">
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
              className="mt-7 inline-block font-semibold text-coral-600 hover:text-coral-500"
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
                className={`rounded-2xl border border-sea-100 bg-white p-6 shadow-sm ${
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
      <section className="bg-sea-50 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-coral-600 uppercase">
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
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sea-100 text-sea-700 transition-colors group-hover:bg-coral-500 group-hover:text-white">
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
          <p className="mt-6 font-display text-sea-300 italic">
            Pastor James Julian · Senior Pastor
          </p>
          <Link
            href="/who-we-are"
            className="mt-8 inline-block rounded-full bg-sand-50 px-7 py-3 font-semibold text-sea-900 transition-transform hover:scale-105"
          >
            Meet Our Pastors
          </Link>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-sand-100 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-coral-600 uppercase">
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
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral-500 text-xs font-bold text-white">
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
              className="mt-8 inline-block rounded-full bg-coral-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-coral-500/25 transition-all hover:scale-105 hover:bg-coral-600"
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
