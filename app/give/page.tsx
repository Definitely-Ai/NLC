import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Online Giving & Tithing",
  description:
    "Give online or tithe securely through Realm at New Life Church Bonita Springs. Give in person Sundays at 11 AM, or by mail — every gift fuels ministry in Bonita and beyond.",
  path: "/give",
  locale: "en",
});

const giveJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://nlc-rust.vercel.app/give#webpage",
      name: "Giving at New Life Church Bonita Springs",
      url: "https://nlc-rust.vercel.app/give",
      inLanguage: "en-US",
      isPartOf: { "@id": "https://nlc-rust.vercel.app/#church" },
      about: { "@id": "https://nlc-rust.vercel.app/#church" },
      potentialAction: {
        "@type": "DonateAction",
        target:
          "https://onrealm.org/NewLifeChurchBonitaSprings/-/form/give/now",
        recipient: { "@id": "https://nlc-rust.vercel.app/#church" },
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
          name: "Giving",
          item: "https://nlc-rust.vercel.app/give",
        },
      ],
    },
  ],
};

export default function Give() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(giveJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Giving"
        title="Generosity is worship."
        subtitle='"Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7'
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="overflow-hidden rounded-3xl bg-sea-900 px-8 py-12 text-center sm:px-16">
          <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
            The Easiest Way
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            Give online in seconds.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Give online or tithe securely through Realm, our giving
            platform — one-time or recurring, from any device.
          </p>
          <a
            href="https://onrealm.org/NewLifeChurchBonitaSprings/-/form/give/now"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-full bg-gold-500 px-10 py-4 font-display text-xl font-semibold text-sea-950 shadow-lg shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
          >
            Give Now →
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="font-display text-2xl font-semibold text-sea-900">
              Give in person
            </p>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Join us any Sunday and give during the worship service — an
              offering box is also available in the lobby.
            </p>
            <p className="mt-5 font-display text-lg text-sea-700">
              Sundays · 11:00 AM
            </p>
          </div>
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="font-display text-2xl font-semibold text-sea-900">
              Give by mail
            </p>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Checks may be made payable to{" "}
              <span className="font-semibold">New Life Church</span> and mailed
              to:
            </p>
            <address className="mt-5 font-display text-lg text-sea-700 not-italic">
              3971 Via Del Rey
              <br />
              Bonita Springs, FL 34134
            </address>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {[
            ["Local", "Ministry in Bonita — kids, students, families, and neighbors served every week."],
            ["Faithful", "Every dollar is stewarded with integrity and accountability by our leadership."],
            ["Beyond", "Missions and partnerships carrying the gospel far past Bonita Springs."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-sea-50 p-7">
              <p className="font-display text-xl font-semibold text-sea-800">{t}</p>
              <p className="mt-2 leading-relaxed text-sea-800/75">{d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sea-800/75">
          Questions about giving? Call the office at{" "}
          <a href="tel:+12399922952" className="font-semibold text-gold-600 hover:text-gold-500">
            (239) 992-2952
          </a>{" "}
          — Monday through Thursday, 9 AM to 4 PM.
        </p>
      </section>
    </>
  );
}
