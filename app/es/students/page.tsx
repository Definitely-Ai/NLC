import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../../components/BrandIcon";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Student Life — Grupo de Jóvenes Bonita Springs",
  description:
    "Student Life es nuestro ministerio de jóvenes de 6.º a 12.º grado en New Life Church Bonita Springs. Domingos 9:45–10:30 AM y miércoles 6 PM, con autobús K–12 por Bonita — llama al (239) 992-2952.",
  path: "/es/students",
  locale: "es",
});

const studentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalEvent",
      name: "Student Life — Domingo",
      description:
        "Student Life, el ministerio de New Life Church para estudiantes de 6.º a 12.º grado, se reúne los domingos durante Life Groups.",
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
        audienceType: "estudiantes de 6.º a 12.º grado",
      },
      inLanguage: "es-US",
    },
    {
      "@type": "EducationalEvent",
      name: "Student Life — Miércoles",
      description:
        "Student Life se reúne los miércoles por la noche después de una cena familiar en el gimnasio; un autobús K–12 recorre Bonita para los estudiantes que necesitan transporte.",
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
        audienceType: "estudiantes de 6.º a 12.º grado",
      },
      inLanguage: "es-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://nlc-rust.vercel.app/es",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vida Estudiantil",
          item: "https://nlc-rust.vercel.app/es/students",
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

const calendar = {
  kicker: "Otoño 2026",
  title: "Masa × velocidad = impulso.",
  intro:
    "Revolution: un avivamiento espiritual entre los estudiantes del suroeste de Florida y más allá. Esto es lo que ya está en el calendario.",
  verse:
    "Que nadie te menosprecie por ser joven. Al contrario, que los creyentes vean en ti un ejemplo a seguir en la manera de hablar, en la conducta, y en amor, fe y pureza.",
  verseRef: "1 Timoteo 4:12, NVI",
  columns: [
    {
      heading: "Viajes y retiros",
      tint: "bg-gold-100",
      items: [
        { date: "20 – 27 nov 2026", label: "Viaje misionero", detail: "Puebla, México — toda la iglesia" },
        { date: "12 – 15 feb 2027", label: "Retiro de invierno", detail: "Camp Crosspoint, GA" },
        { date: "12 – 18 jun 2027", label: "Viaje misionero", detail: "Bayamón, Puerto Rico" },
        { date: "28 jun 2027", label: "Student Life Kids Camp", detail: "SEU, Lakeland, FL" },
      ],
    },
    {
      heading: "S.N.T. (Sunday Night Thang)",
      tint: "bg-sage-100",
      items: [
        { date: "6 sep 2026", label: "Lock-in (noche completa)" },
        { date: "4 oct 2026", label: "Noche de juegos desordenados" },
      ],
    },
    {
      heading: "Toda la iglesia",
      tint: "bg-sea-100",
      items: [
        { date: "20 sep 2026", label: "Domingo de Regreso a la Iglesia" },
        { date: "28 oct 2026", label: "Trunk-or-Treat" },
        { date: "17 nov 2026", label: "Banquete de Acción de Gracias" },
        { date: "13 dic 2026", label: "Programa de Navidad" },
        { date: "24 dic 2026", label: "Servicio de Nochebuena" },
      ],
    },
  ],
  tbaHeading: "Por anunciar",
  tba: ["Recaudaciones para los viajes misioneros", "Campamento de chicos / pijamada de chicas"],
  contactHeading: "Comunícate con el Pastor Rick",
  contactRole: "Pastor Asociado de Adoración y Ministerios de Nueva Generación",
  contactEmail: "rick@rickfutch.com",
  contactPhone: "(615) 202-4580",
  contactTel: "+16152024580",
};

export default function StudentsEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
            Secundaria + Preparatoria
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-6xl leading-[0.95] font-bold text-white sm:text-8xl">
            VIDA
            <br />
            <span className="text-gold-500">ESTUDIANTIL.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-xl leading-relaxed text-sea-50/90">
            Fe, amigos y comida — la iglesia primitiva descubrió esa
            combinación en Hechos 2. Domingos de 9:45 a 10:30 AM y miércoles a las 6 PM.
          </p>
          <p className="animate-fade-up delay-200 mt-3 max-w-xl text-base leading-relaxed text-sea-50/75">
            Student Life es el ministerio de New Life Church para estudiantes
            de 6.º a 12.º grado en Bonita Springs. Se reúne los domingos de
            9:45 a 10:30 AM durante Life Groups y los miércoles a las 6:00 PM,
            y un autobús de la iglesia recorre Bonita llevando estudiantes de
            K a 12.º los miércoles por la noche.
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
            <a
              href="https://www.facebook.com/NLCBStudents"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              Síguenos en Facebook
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


      {/* Miércoles: primero la cena, y autobús si lo necesitas */}
      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-gold-100 p-7">
            <p className="text-xs font-bold tracking-widest text-gold-700 uppercase">
              Miércoles · 6:00 – 6:30 PM · El Gimnasio
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sea-900">
              Primero la cena — todos los miércoles
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/80">
              Una cena familiar en el gimnasio antes de que los grupos se
              separen. Los estudiantes comen a las 6 y luego pasan a Student Life.
            </p>
          </div>
          <div className="rounded-2xl bg-sea-900 p-7">
            <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
              Miércoles · K–12.º
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sand-50">
              ¿Necesitas transporte? Tenemos autobús.
            </p>
            <p className="mt-2 leading-relaxed text-sand-100/80">
              New Life se enorgullece de ofrecer un ministerio de autobús para
              estudiantes de K a 12.º en todo Bonita los miércoles por la noche.
              Si llegar hasta aquí es lo único que estorba, no tiene por qué serlo.
            </p>
            <a
              href="tel:+12399922952"
              className="mt-4 inline-block font-semibold text-gold-300 hover:text-gold-200"
            >
              Llama a la iglesia al (239) 992-2952 para los detalles de recogida.
            </a>
          </div>
        </div>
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
              domingos de 9:45 a 10:30 AM durante Life Groups, y otra vez los miércoles a las 6. ¿Preguntas?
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
              Domingos · 9:45–10:30 AM · Miércoles · 6:00 PM · 3971 Via Del Rey.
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
