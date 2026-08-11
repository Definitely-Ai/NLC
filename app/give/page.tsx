import type { Metadata } from "next";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Giving",
  description:
    "Giving at New Life Church Bonita Springs is an act of worship. Give in person on Sundays or by mail — every gift fuels ministry in Bonita and beyond.",
};

export default function Give() {
  return (
    <>
      <PageHero
        kicker="Giving"
        title="Generosity is worship."
        subtitle='"Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7'
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="font-display text-2xl font-semibold text-sea-900">
              Give in person
            </p>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Join us any Sunday and give during the worship service — an
              offering box is also available in the lobby.
            </p>
            <p className="mt-5 font-display text-lg text-sea-700">
              Sundays · 10:00 AM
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
              <p className="mt-2 leading-relaxed text-sea-800/70">{d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sea-800/70">
          Questions about giving? Call the office at{" "}
          <a href="tel:+12399922952" className="font-semibold text-coral-600 hover:text-coral-500">
            (239) 992-2952
          </a>{" "}
          — Monday through Thursday, 9 AM to 4 PM.
        </p>
      </section>
    </>
  );
}
