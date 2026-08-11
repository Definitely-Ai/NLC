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
    <section className="relative overflow-hidden bg-sea-900 pt-36 pb-20">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60rem 30rem at 85% 0%, #29666b 0%, transparent 60%), linear-gradient(180deg, #12292c 0%, #1e4347 100%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="animate-fade-up font-display text-sea-300 italic">{kicker}</p>
        <h1 className="animate-fade-up delay-100 mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-sand-50 sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up delay-200 mt-5 max-w-2xl text-lg leading-relaxed text-sand-100/80">
            {subtitle}
          </p>
        )}
      </div>
      <svg
        className="absolute bottom-[-1px] left-0 w-full text-sand-50"
        viewBox="0 0 1440 60"
        fill="currentColor"
        preserveAspectRatio="none"
      >
        <path d="M0 36c120 16 300 26 480 20s360-24 540-26 300 14 420 22v8H0V36z" />
      </svg>
    </section>
  );
}
