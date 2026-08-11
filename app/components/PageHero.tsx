export default function PageHero({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-sea-50 pt-36 pb-16">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(50rem 26rem at 88% -10%, #e3eee6 0%, transparent 60%), radial-gradient(40rem 22rem at 0% 110%, #f6ecd6 0%, transparent 55%), linear-gradient(180deg, #f2f7f6 0%, #fcfcfb 100%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.22em] text-gold-600 uppercase">
          {kicker}
        </p>
        <h1 className="animate-fade-up delay-100 mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-sea-900 sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up delay-200 mt-5 max-w-2xl text-lg leading-relaxed text-sea-800/75">
            {subtitle}
          </p>
        )}
        <div className="animate-fade-up delay-200 mt-8 h-1 w-24 rounded-full bg-gold-500" />
      </div>
    </section>
  );
}
