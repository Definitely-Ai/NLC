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
        <div className="overflow-hidden rounded-3xl bg-sea-900 shadow-xl shadow-sea-900/20">
          <div className="flex flex-wrap items-center justify-between gap-3 px-7 pt-6 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
                Reproduciendo
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                El Sermón Más Reciente
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@NLCBonita?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              Suscríbete en YouTube
            </a>
          </div>
          <div className="aspect-video w-full">
            <iframe
              title="New Life Church — sermones recientes"
              src="https://www.youtube.com/embed/videoseries?list=UUtWBqHJ4TH87p1_8zU_gz9w"
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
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

        <div className="mt-14">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Mantente Conectado
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-sea-900">
            Síguenos durante toda la semana.
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-sea-100 bg-white shadow-sm">
              <iframe
                title="New Life Church en Facebook"
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fnlcbonita&tabs=timeline&width=500&height=480&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true"
                className="h-[480px] w-full border-0"
                loading="lazy"
                allow="encrypted-media"
              />
            </div>
            <div className="flex flex-col gap-6">
              <a
                href="https://www.instagram.com/nlcbonita"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 flex-col justify-center rounded-3xl p-9 text-white shadow-sm transition-transform hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 8.7a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm0 5.4a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2zm4.2-5.5a.8.8 0 11-1.6 0 .8.8 0 011.6 0zM12 6.4c1.8 0 2 0 2.7.1 1.9.1 2.8 1 2.9 2.9 0 .7.1.9.1 2.6s0 2-.1 2.7c-.1 1.9-1 2.8-2.9 2.9-.7 0-.9.1-2.7.1s-2 0-2.7-.1c-1.9-.1-2.8-1-2.9-2.9 0-.7-.1-.9-.1-2.7s0-2 .1-2.6c.1-1.9 1-2.8 2.9-2.9.7-.1.9-.1 2.7-.1zM12 5c-1.9 0-2.1 0-2.8.1-2.5.1-3.9 1.5-4 4C5 9.8 5 10 5 12s0 2.2.1 2.9c.1 2.5 1.5 3.9 4 4 .7.1.9.1 2.9.1s2.2 0 2.9-.1c2.5-.1 3.9-1.5 4-4 .1-.7.1-.9.1-2.9s0-2.2-.1-2.9c-.1-2.5-1.5-3.9-4-4C14.2 5 14 5 12 5z" />
                </svg>
                <p className="mt-4 font-display text-2xl font-semibold">
                  @nlcbonita en Instagram
                </p>
                <p className="mt-2 text-white/85">
                  Fotos de los domingos, Grupos de Vida y todo lo de Amamos a
                  Bonita — síguenos y saluda.
                </p>
                <p className="mt-4 font-semibold underline-offset-4 group-hover:underline">
                  Síguenos →
                </p>
              </a>
              <a
                href="https://www.facebook.com/nlcbonita"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 flex-col justify-center rounded-3xl bg-[#1877F2] p-9 text-white shadow-sm transition-transform hover:scale-[1.02]"
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7h2.5l.5-3h-3V9.1c0-.9.3-1.6 1.7-1.6H17V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4 1.5-4 4.1V11H8v3h2.5v7h3z" />
                </svg>
                <p className="mt-4 font-display text-2xl font-semibold">
                  New Life Church en Facebook
                </p>
                <p className="mt-2 text-white/85">
                  Anuncios, invitaciones a eventos y enlaces a sermones — la
                  manera más fácil de estar al día con la familia de la iglesia.
                </p>
                <p className="mt-4 font-semibold underline-offset-4 group-hover:underline">
                  Dale me gusta y síguenos →
                </p>
              </a>
            </div>
          </div>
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
