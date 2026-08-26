import Image from "next/image";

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
    <section className="relative overflow-hidden pt-36 pb-16">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(50rem 28rem at 90% -10%, #52AF82 0%, transparent 60%), radial-gradient(40rem 24rem at -5% 115%, #faca78 0%, transparent 55%), linear-gradient(135deg, #0d6470 0%, #0f818a 55%, #11a3a9 100%)",
        }}
      />
      <Image
        src="/brand/nlc-symbol.svg"
        alt=""
        aria-hidden="true"
        width={288}
        height={360}
        unoptimized
        className="absolute right-[-3rem] bottom-[-4rem] hidden w-72 rotate-6 opacity-10 brightness-0 invert lg:block"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
          {kicker}
        </p>
        <h1 className="animate-fade-up delay-100 mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-white sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up delay-200 mt-5 max-w-2xl text-lg leading-relaxed text-sea-50/90">
            {subtitle}
          </p>
        )}
        <div className="animate-fade-up delay-200 mt-8 h-1 w-24 rounded-full bg-gold-500" />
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
  );
}
