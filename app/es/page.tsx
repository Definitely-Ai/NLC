import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nueva Vida | Iglesia en Bonita Springs, FL",
  description:
    "Amamos a Bonita. New Life Church existe para hacer discípulos de Jesucristo en Bonita y más allá. Domingos — Adoración 10:00 AM, Grupos de Vida 11:15 AM.",
};

const ministries = [
  {
    title: "NLC Kids",
    text: "Un lugar seguro y divertido donde los niños descubren a Jesús a su nivel — cada domingo durante la adoración y los Grupos de Vida.",
    icon: "M12 3l2.1 4.6 5 .6-3.7 3.4 1 4.9L12 14l-4.4 2.5 1-4.9L4.9 8.2l5-.6L12 3z",
  },
  {
    title: "Vida Estudiantil",
    text: "Jóvenes de secundaria y preparatoria creciendo en fe y amistad, guiados por líderes que realmente se preocupan.",
    icon: "M4 19V6a2 2 0 012-2h12a2 2 0 012 2v13M4 19h16M9 8h6M9 12h6",
  },
  {
    title: "Ministerio de Mujeres",
    text: "Estudio bíblico, oración y comunidad genuina — mujeres animando a mujeres en cada etapa de la vida.",
    icon: "M12 21C7 17 3 13.4 3 9.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 2.5C21 13.4 17 17 12 21z",
  },
  {
    title: "Ministerio de Hombres",
    text: "Hierro con hierro se afila. Hombres reunidos alrededor de la Palabra, el desayuno y la conversación honesta.",
    icon: "M6 20v-2a6 6 0 0112 0v2M12 4a4 4 0 100 8 4 4 0 000-8z",
  },
  {
    title: "Grupos de Vida para Adultos",
    text: "Domingos a las 11:15 AM — donde el sermón se convierte en conversación y las filas en relaciones.",
    icon: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M16 4a4 4 0 11-8 0M8 4a4 4 0 018 0",
  },
  {
    title: "Adoración y Música",
    text: "Adoración centrada en Cristo, dirigida por el Pastor Rick Futch y un equipo que ama señalar a Jesús.",
    icon: "M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

export default function HomeEs() {
  return (
    <>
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
            Amamos a <span className="text-sage-600">Bonita</span>
            <span className="text-gold-500">.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-sea-800/80">
            Existimos para hacer discípulos de Jesucristo en Bonita y más allá —
            amando a Dios de todo corazón, aprendiendo Su Palabra fielmente y
            viviendo para Su gloria cada día.
          </p>
          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/es/im-new"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Planifica tu Visita
            </Link>
            <Link
              href="/es/sermons"
              className="rounded-full border border-sea-300 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              Ver un Sermón
            </Link>
          </div>

          <div className="animate-fade-up delay-300 mt-14 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-sea-100 bg-white/80 px-6 py-4 shadow-sm backdrop-blur-sm">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Domingos
              </p>
              <p className="mt-0.5 font-display text-xl text-sea-900">
                Adoración 10:00 AM · Grupos de Vida 11:15 AM
              </p>
            </div>
            <div className="hidden h-10 w-px bg-sea-100 sm:block" />
            <p className="text-sm text-sea-800/70">
              3971 Via Del Rey, Bonita Springs, FL
            </p>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-gold-500 py-3" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center">
              {[
                "Amamos a Bonita",
                "Domingos · 10:00 AM",
                "Ven tal como eres",
                "El café está listo",
                "A los niños les encanta",
                "Te guardamos un asiento",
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

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Nuestra Misión
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-sea-900 sm:text-5xl">
              Discípulos de Jesús, en Bonita y más allá.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sea-800/80">
              &ldquo;A él anunciamos, amonestando a todo hombre, y enseñando a
              todo hombre en toda sabiduría, a fin de presentar perfecto en
              Cristo Jesús a todo hombre.&rdquo;
              <span className="mt-1 block font-display text-sea-600 italic">
                — Colosenses 1:28
              </span>
            </p>
            <p className="mt-5 leading-relaxed text-sea-800/80">
              Todo lo que hacemos fluye de esa misión. Ya sea la adoración
              dominical, un Grupo de Vida alrededor de una mesa, o servir a
              nuestros vecinos por todo Bonita Springs — estamos aquí para
              ayudar a las personas a conocer a Jesús y crecer para ser como Él.
            </p>
            <Link
              href="/es/who-we-are"
              className="mt-7 inline-block font-semibold text-gold-600 hover:text-gold-500"
            >
              Conoce a nuestra iglesia →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            {[
              ["Amar a Dios", "de todo corazón — adoración centrada en Cristo, no en nosotros."],
              ["Aprender Su Palabra", "fielmente — versículo por versículo, domingo tras domingo."],
              ["Vivir para Su Gloria", "cada día — en casa, en el trabajo, por todo Bonita."],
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

      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Ministerios
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Un lugar para cada persona, de cada edad.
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
            También nos asociamos con{" "}
            <span className="font-semibold text-sea-900">
              Bonita Springs Academy
            </span>{" "}
            y{" "}
            <span className="font-semibold text-sea-900">
              Grace Classical Academy
            </span>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="overflow-hidden rounded-3xl bg-sea-900 px-8 py-14 text-center sm:px-16">
          <p className="mx-auto max-w-3xl font-display text-3xl leading-snug text-sand-50 sm:text-4xl">
            &ldquo;La iglesia no es un edificio que visitas — es una familia a
            la que perteneces. Ven tal como eres. Te guardamos un asiento.&rdquo;
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/james.jpg" alt="Pastor James Julian" className="h-14 w-14 rounded-full border-2 border-gold-500 object-cover object-top" />
            <p className="font-display text-sage-300 italic">
              Pastor James Julian · Pastor Principal
            </p>
          </div>
          <Link
            href="/es/who-we-are"
            className="mt-8 inline-block rounded-full bg-sand-50 px-7 py-3 font-semibold text-sea-900 transition-transform hover:scale-105"
          >
            Conoce a Nuestros Pastores
          </Link>
        </div>
      </section>

      <section className="bg-sage-100 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Este Domingo
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Tu primera visita, sin complicaciones.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                ["10:00 AM", "Adoración — cantos, oración y enseñanza bíblica (unos 75 minutos)."],
                ["11:15 AM", "Grupos de Vida — café en mano, Biblia abierta, conversación real."],
                ["Ven tal como eres", "De sandalias o de gala — encajarás de cualquier manera."],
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
              href="/es/im-new"
              className="mt-8 inline-block rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Qué Esperar
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg shadow-sea-900/10">
            <iframe
              title="Mapa a New Life Church, 3971 Via Del Rey, Bonita Springs FL"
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
