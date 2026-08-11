import type { Metadata } from "next";
import PageHero from "../../components/PageHero";

export const metadata: Metadata = {
  title: "Servicios y Sermones",
  description:
    "Mira los sermones de New Life Church Bonita Springs en YouTube y Vimeo. Enseñanza bíblica fiel, versículo por versículo, cada domingo a las 10:00 AM.",
};

export default function SermonsEs() {
  return (
    <>
      <PageHero
        kicker="Servicios y Sermones"
        title="La Palabra, enseñada fielmente."
        subtitle="¿Te perdiste un domingo, o quieres conocernos antes de visitar? Cada sermón está disponible en línea — enseñanza versículo por versículo a través de los libros de la Biblia."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <a
            href="https://www.youtube.com/@NLCBonita"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-sea-100 bg-white p-9 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.6 8.2a2.4 2.4 0 00-1.7-1.7C18.4 6 12 6 12 6s-6.4 0-7.9.4a2.4 2.4 0 00-1.7 1.8C2 9.7 2 12.9 2 12.9s0 3.1.4 4.6a2.4 2.4 0 001.7 1.7c1.5.5 7.9.5 7.9.5s6.4 0 7.9-.4a2.4 2.4 0 001.7-1.7c.4-1.5.4-4.7.4-4.7s0-3.1-.4-4.7zM10 15.6V10.1l5.3 2.8-5.3 2.7z" />
              </svg>
            </div>
            <p className="mt-6 font-display text-2xl font-semibold text-sea-900">
              Ver en YouTube
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/70">
              Nuestra biblioteca completa de sermones y series en{" "}
              <span className="font-semibold">@NLCBonita</span> — suscríbete para
              no perderte ningún mensaje.
            </p>
            <p className="mt-4 font-semibold text-gold-600 group-hover:text-gold-500">
              youtube.com/@NLCBonita →
            </p>
          </a>

          <a
            href="https://vimeo.com/nlcbonita"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-sea-100 bg-white p-9 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500 text-white">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7.4c-.1 2-1.5 4.6-4.2 8-2.8 3.6-5.2 5.3-7.2 5.3-1.2 0-2.2-1.1-3-3.3L6 11.5C5.4 9.3 4.7 8.2 4 8.2c-.1 0-.7.3-1.6 1L1.5 8c1-.9 2-1.8 3-2.7C5.8 4.1 6.8 3.5 7.5 3.4c1.5-.1 2.4.9 2.8 3.1.4 2.4.6 3.8.8 4.4.4 2 .9 3 1.4 3 .4 0 1-.6 1.8-1.9.8-1.2 1.2-2.2 1.3-2.8.1-1.1-.3-1.6-1.3-1.6-.5 0-1 .1-1.5.3 1-3.2 2.9-4.8 5.7-4.7 2 .1 3 1.4 2.9 4.2z" />
              </svg>
            </div>
            <p className="mt-6 font-display text-2xl font-semibold text-sea-900">
              Ver en Vimeo
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/70">
              ¿Prefieres Vimeo? Nuestras series de enseñanza también están
              archivadas allí — la misma enseñanza fiel, sin anuncios.
            </p>
            <p className="mt-4 font-semibold text-gold-600 group-hover:text-gold-500">
              vimeo.com/nlcbonita →
            </p>
          </a>
        </div>

        <div className="mt-14 rounded-3xl bg-sea-50 p-9 sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Mejor en persona
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-sea-900">
                Un sermón es bueno. Una familia de iglesia es mejor.
              </h2>
              <p className="mt-4 leading-relaxed text-sea-800/75">
                Los sermones en línea son una gran muestra de New Life — pero no
                pueden darte un café, aprender tu nombre ni orar contigo.
                Acompáñanos el domingo a las 10:00 AM.
              </p>
            </div>
            <div className="rounded-2xl border border-sea-100 bg-white p-7 text-center shadow-sm">
              <p className="font-display text-4xl font-semibold text-sea-800">
                Domingos · 10:00 AM
              </p>
              <p className="mt-2 text-sea-800/70">
                3971 Via Del Rey, Bonita Springs, FL
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
