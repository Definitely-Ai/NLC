import Link from "next/link";
import Image from "next/image";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";
import amandaPhoto from "../../../public/team/amanda.jpg";
import christinePhoto from "../../../public/team/christine.jpg";
import jamesPhoto from "../../../public/team/james.jpg";
import rickPhoto from "../../../public/team/rick.jpg";

export const metadata = createPageMetadata({
  title: "Quiénes Somos | New Life Church Bonita Springs",
  description:
    "Conoce al Pastor James Julian y al Pastor Rick Futch de New Life Church en Bonita Springs, FL — nuestra misión, nuestro equipo y lo que nos define, en 3971 Via Del Rey.",
  path: "/es/who-we-are",
  locale: "es",
});

const aboutJsonLdEs = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://nlc-rust.vercel.app/es/who-we-are#webpage",
      url: "https://nlc-rust.vercel.app/es/who-we-are",
      name: "Quiénes Somos | New Life Church Bonita Springs",
      inLanguage: "es-US",
      isPartOf: { "@id": "https://nlc-rust.vercel.app/#church" },
      about: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
    {
      "@type": "Person",
      "@id": "https://nlc-rust.vercel.app/es/who-we-are#james-julian",
      name: "James Julian",
      jobTitle: "Pastor Principal",
      worksFor: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
    {
      "@type": "Person",
      "@id": "https://nlc-rust.vercel.app/es/who-we-are#rick-futch",
      name: "Rick Futch",
      jobTitle: "Pastor Asociado, Adoración y Nueva Generación",
      worksFor: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
  ],
};

const pastors = [
  {
    name: "James Julian",
    role: "Pastor Principal",
    photo: jamesPhoto,
    bio: "Nacido en Greeneville, Tennessee, el Pastor James estudió en Gardner-Webb University y en el Seminario Teológico Bautista de Nueva Orleans. Antes de llegar a New Life en 2018, sirvió en iglesias de Carolina del Norte, Luisiana y Tennessee por más de una década. Él y su esposa Haley tienen dos hijas, Joy y Natalie.",
  },
  {
    name: "Rick Futch",
    role: "Pastor Asociado · Adoración y Nueva Generación",
    photo: rickPhoto,
    bio: "Llamado al ministerio vocacional mientras estudiaba en la Universidad de Miami, Rick aporta años de experiencia en jóvenes, adoración y misiones en Florida, Texas y Tennessee. También sirve con The Forerunner Group como líder de adoración y movilizador de misiones. Rick vive en Bonita Springs con su esposa y sus dos hijos.",
  },
];

const team = [
  { name: "Amanda", role: "Administradora de Oficina · Equipo de Ministerio Pastoral", photo: amandaPhoto },
  {
    name: "Christine",
    role: "Directora de Bonita Springs Academy",
    photo: christinePhoto,
  },
];

const values = [
  {
    title: "Centrados en el Evangelio",
    text: "Jesús — Su vida, muerte y resurrección — es el centro de cada sermón, canción y ministerio.",
  },
  {
    title: "Saturados de la Biblia",
    text: "Enseñamos la Palabra fielmente, libro por libro, confiando en que la Escritura hace lo que solo ella puede hacer.",
  },
  {
    title: "Formados como Familia",
    text: "La iglesia es una familia, no un evento. Conocemos los nombres, compartimos comidas y llevamos las cargas unos de otros.",
  },
  {
    title: "Amamos a Nuestra Comunidad",
    text: "Amamos a Bonita no es un eslogan — es cómo servimos a escuelas, vecinos y nuestra ciudad.",
  },
];

export default function WhoWeAreEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLdEs).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Quiénes Somos"
        title="Una familia de iglesia en misión."
        subtitle="Nuestra misión es hacer discípulos de Jesucristo en Bonita y más allá — ayudando a las personas a amar a Dios de todo corazón, aprender Su Palabra fielmente y vivir para Su gloria cada día. (Colosenses 1:28)"
      />

      <section className="mx-auto max-w-6xl px-5 pt-10">
        <p className="leading-relaxed text-sea-800/80">
          New Life Church se reúne en 3971 Via Del Rey, Bonita Springs, FL,
          con Life Groups los domingos a las 9:45 AM y Adoración a las 11:00
          AM. Este sitio está en inglés y español — visita nuestra{" "}
          <Link href="/who-we-are" className="font-semibold text-gold-600 hover:text-gold-500">
            página en inglés
          </Link>{" "}
          para New Life Church en inglés.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-semibold text-sea-900">
          Nuestros Pastores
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
          Equipo de Ministerio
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
            Lo que nos define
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
              href="/es/im-new"
              className="inline-block rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Ven a Conocernos Este Domingo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
