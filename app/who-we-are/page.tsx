import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Meet the pastors and team of New Life Church Bonita Springs, and learn about our mission to make disciples of Jesus Christ in Bonita and beyond.",
};

const pastors = [
  {
    name: "James Julian",
    role: "Senior Pastor",
    photo: "/team/james.jpg",
    bio: "Born in Greeneville, Tennessee, Pastor James studied at Gardner-Webb University and New Orleans Baptist Theological Seminary. Before coming to New Life in 2018, he served churches in North Carolina, Louisiana, and Tennessee for over a decade. He and his wife Haley have two daughters, Joy and Natalie.",
  },
  {
    name: "Rick Futch",
    role: "Associate Pastor · Worship & Next Gen",
    photo: "/team/rick.jpg",
    bio: "Called to vocational ministry while at the University of Miami, Rick brings years of experience in youth, worship, and missions across Florida, Texas, and Tennessee. He also serves with The Forerunner Group as a worship leader and missions mobilizer. Rick lives in Estero with his wife Emily and their three children.",
  },
];

const team = [
  { name: "Amanda", role: "Pastoral Ministry Team", photo: "/team/amanda.jpg" },
  {
    name: "Christine",
    role: "Office Administrator · Bonita Springs Academy Director",
    photo: "/team/christine.jpg",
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
      <PageHero
        kicker="Who We Are"
        title="A church family on mission."
        subtitle="Our mission is to make disciples of Jesus Christ in Bonita and beyond — helping people love God wholeheartedly, learn His Word faithfully, and live for His glory every day. (Colossians 1:28)"
      />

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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-20 w-20 rounded-full border-2 border-gold-500 object-cover object-top"
                />
                <div>
                  <p className="font-display text-2xl font-semibold text-sea-900">
                    {p.name}
                  </p>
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.photo}
                alt={p.name}
                className="h-16 w-16 shrink-0 rounded-full border-2 border-sage-500 object-cover object-top"
              />
              <div>
                <p className="font-display text-xl font-semibold text-sea-900">
                  {p.name}
                </p>
                <p className="text-sm text-sea-800/70">{p.role}</p>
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
                <p className="font-display text-xl font-semibold text-sea-800">
                  {v.title}
                </p>
                <p className="mt-2 leading-relaxed text-sea-800/70">{v.text}</p>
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
