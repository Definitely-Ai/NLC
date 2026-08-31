import Link from "next/link";
import Image from "next/image";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";
import amandaPhoto from "../../public/team/amanda.jpg";
import christinePhoto from "../../public/team/christine.jpg";
import jamesPhoto from "../../public/team/james.jpg";
import rickPhoto from "../../public/team/rick.jpg";

export const metadata = createPageMetadata({
  title: "Who We Are | New Life Church Bonita Springs",
  description:
    "Meet Pastor James Julian and Pastor Rick Futch of New Life Church, Bonita Springs, FL — our mission, our team, and what shapes this church family at 3971 Via Del Rey.",
  path: "/who-we-are",
  locale: "en",
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://nlc-rust.vercel.app/who-we-are#webpage",
      url: "https://nlc-rust.vercel.app/who-we-are",
      name: "Who We Are | New Life Church Bonita Springs",
      inLanguage: "en-US",
      isPartOf: { "@id": "https://nlc-rust.vercel.app/#church" },
      about: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
    {
      "@type": "Person",
      "@id": "https://nlc-rust.vercel.app/who-we-are#james-julian",
      name: "James Julian",
      jobTitle: "Senior Pastor",
      worksFor: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
    {
      "@type": "Person",
      "@id": "https://nlc-rust.vercel.app/who-we-are#rick-futch",
      name: "Rick Futch",
      jobTitle: "Associate Pastor, Worship & Next Gen",
      worksFor: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
  ],
};

const pastors = [
  {
    name: "James Julian",
    role: "Senior Pastor",
    photo: jamesPhoto,
    bio: "Born in Greeneville, Tennessee, Pastor James studied at Gardner-Webb University and New Orleans Baptist Theological Seminary. Before coming to New Life in 2018, he served churches in North Carolina, Louisiana, and Tennessee for over a decade. He and his wife Haley have two daughters, Joy and Natalie.",
  },
  {
    name: "Rick Futch",
    role: "Associate Pastor · Worship & Next Gen",
    photo: rickPhoto,
    bio: "Called to vocational ministry while at the University of Miami, Rick brings years of experience in youth, worship, and missions across Florida, Texas, and Tennessee. He also serves with The Forerunner Group as a worship leader and missions mobilizer. Rick lives in Bonita Springs with his wife and their two sons.",
  },
];

const team = [
  { name: "Amanda", role: "Office Administrator · Pastoral Ministry Team", photo: amandaPhoto },
  {
    name: "Christine",
    role: "Bonita Springs Academy Director",
    photo: christinePhoto,
  },
];

const values = [
  {
    title: "Gospel-Centered",
    text: "Jesus — His life, death, and resurrection — is the center of every sermon, song, and ministry.",
  },
  {
    title: "Bible-Saturated",
    text: "We teach the Word faithfully, book by book, trusting Scripture to do what only Scripture can.",
  },
  {
    title: "Family-Shaped",
    text: "Church is a family, not an event. We know names, share meals, and carry each other's burdens.",
  },
  {
    title: "Community-Loving",
    text: "We Love Bonita isn't a slogan — it's how we serve schools, neighbors, and our city.",
  },
];

export default function WhoWeAre() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Who We Are"
        title="A church family on mission."
        subtitle="Our mission is to make disciples of Jesus Christ in Bonita and beyond — helping people love God wholeheartedly, learn His Word faithfully, and live for His glory every day. (Colossians 1:28)"
      />

      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="leading-relaxed text-sea-800/80">
          New Life Church meets at 3971 Via Del Rey, Bonita Springs, FL, with
          Life Groups Sundays at 9:45 AM and Worship at 11:00 AM. This site is
          written in English and Spanish — visit our{" "}
          <Link href="/es/who-we-are" className="font-semibold text-gold-600 hover:text-gold-500">
            Spanish-language page
          </Link>{" "}
          for Nueva Vida en español.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-semibold text-sea-900">
          Our Pastors
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {pastors.map((p) => (
            <div
              key={p.name}
              className="rounded-3xl border border-sea-100 bg-white p-8 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={p.photo}
                  alt={p.name}
                  placeholder="blur"
                  sizes="80px"
                  className="h-20 w-20 rounded-full border-2 border-gold-500 object-cover object-top"
                />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-sea-900">
                    {p.name}
                  </h3>
                  <p className="text-sm font-medium text-gold-600">{p.role}</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-sea-800/75">{p.bio}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-display text-3xl font-semibold text-sea-900">
          Ministry Team
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {team.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-4 rounded-2xl border border-sea-100 bg-white p-6 shadow-sm"
            >
              <Image
                src={p.photo}
                alt={p.name}
                placeholder="blur"
                sizes="64px"
                className="h-16 w-16 shrink-0 rounded-full border-2 border-sage-500 object-cover object-top"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-sea-900">
                  {p.name}
                </h3>
                <p className="text-sm text-sea-800/75">{p.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sea-50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-semibold text-sea-900">
            What shapes us
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-sea-800">
                  {v.title}
                </h3>
                <p className="mt-2 leading-relaxed text-sea-800/75">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/im-new"
              className="inline-block rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Come Meet Us This Sunday
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
