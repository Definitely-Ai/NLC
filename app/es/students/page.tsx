import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../../components/BrandIcon";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Vida Estudiantil",
  description:
    "Vida Estudiantil en New Life Church Bonita Springs — jóvenes de secundaria y preparatoria creciendo en fe, amistad y diversión. Domingos a las 11:15 AM, con música de adoración que querrás en repetición.",
  path: "/es/students",
  locale: "es",
});

const vibes: Array<{
  icon: BrandIconName;
  title: string;
  text: string;
}> = [
  {
    icon: "students",
    title: "Preguntas Reales, Respuestas Reales",
    text: "Job hizo preguntas difíciles. Tomás dudó en la cara de Jesús. David escribió salmos enteros quejándose. Tus preguntas son bienvenidas aquí — abrimos la Biblia y las tratamos de verdad.",
  },
  {
    icon: "kids",
    title: "Comida y Diversión",
    text: "La iglesia primitiva se reunía a diario y comía junta con alegría (Hechos 2:46). Solo estamos siendo bíblicos con los snacks. Juegos y torneos incluidos.",
  },
  {
    icon: "worship",
    title: "Adoración a Todo Volumen",
    text: "«Alabadle con címbalos resonantes» — lo dijo el Salmo 150, no nosotros. Adoración dirigida por gente que ama la misma música que tú. Canta fuerte o asiente con la cabeza; ambas cuentan.",
  },
  {
    icon: "groups",
    title: "Tu Gente",
    text: "Hierro con hierro se afila (Proverbios 27:17). David tenía a Jonatán, Pablo a Timoteo — nadie vive la fe solo. Amigos de verdad, líderes que saben tu nombre, sin grupitos.",
  },
];

export default function StudentsEs() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50rem 30rem at 90% -10%, #d5ab55 0%, transparent 55%), radial-gradient(45rem 28rem at -5% 110%, #619277 0%, transparent 55%), linear-gradient(135deg, #0e3d45 0%, #1d4e56 60%, #2a6168 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-36 pb-20">
          <p className="animate-fade-up text-sm font-bold tracking-[0.3em] text-gold-400 uppercase">
            Secundaria + Preparatoria
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-6xl leading-[0.95] font-bold text-white sm:text-8xl">
            VIDA
            <br />
            <span className="text-gold-500">ESTUDIANTIL.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-xl leading-relaxed text-sea-50/90">
            Fe, amigos y comida — la iglesia primitiva descubrió esa
            combinación en Hechos 2. Domingos a las 11:15 AM.
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-4">
            <Link
              href="/es/im-new"
              className="rounded-full bg-gold-500 px-8 py-4 text-lg font-bold text-sea-950 shadow-lg shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
            >
              Ven Este Domingo
            </Link>
            <a
              href="https://www.instagram.com/nlc_bonita_students/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              Salúdanos en Instagram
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

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          Cómo es en realidad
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

      <section className="bg-sea-900 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
            Dale Play
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white">
            Haz un ruido alegre.
          </h2>
          <p className="mt-3 max-w-2xl text-sea-50/80">
            El Salmo 100 dice que cantemos con júbilo — nunca dijo nada de
            bajarle el volumen. Hillsong Young &amp; Free y Elevation Rhythm,
            siempre sus últimos lanzamientos.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-display text-xl font-semibold text-gold-300">
                Hillsong Young &amp; Free
              </p>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <iframe
                  title="Hillsong Young & Free — música reciente"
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
                  title="Elevation Rhythm — música reciente"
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

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
              Para los Padres
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-sea-900">
              Seguro, con líderes verificados y centrado en la Escritura.
            </h3>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Vida Estudiantil está dirigida por el Pastor Rick Futch y un
              equipo de líderes con antecedentes verificados que aman a sus
              hijos y toman la Biblia en serio. Los estudiantes se reúnen los
              domingos a las 11:15 AM durante los Grupos de Vida. ¿Preguntas?
              Llámanos al{" "}
              <a href="tel:+12399922952" className="font-semibold text-gold-600">
                (239) 992-2952
              </a>
              .
            </p>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-sea-700 to-sea-900 p-9 text-center">
            <p className="font-display text-3xl font-bold text-white">
              ¿Primera vez? Solo ven.
            </p>
            <p className="mt-3 text-sea-50/85">
              Los pescadores dejaron sus redes con menos aviso (Mateo 4:20).
              Domingos · 11:15 AM · 3971 Via Del Rey.
            </p>
            <Link
              href="/es/im-new"
              className="mx-auto mt-6 w-fit rounded-full bg-gold-500 px-8 py-3.5 font-bold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
            >
              Qué Esperar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
