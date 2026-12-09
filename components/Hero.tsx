import { CLOSING, HERO } from "@/lib/content";
import Button from "@/components/Button";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-paper">
      {HERO.photo ? (
        <>
          <img
            src={HERO.photo.src}
            alt={HERO.photo.alt}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%] brightness-110 saturate-110"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/80 via-forest/40 to-transparent max-md:from-forest/70 max-md:via-forest/45 max-md:to-forest/20"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-forest via-forest to-forest-2"
        />
      )}
      <div className="mx-auto max-w-page px-7 py-20 max-sm:px-5 max-sm:py-16 md:py-32">
        <h1 className="rise rise-1 max-w-[16ch] text-balance font-display text-[clamp(2.9rem,7.2vw,5.8rem)] leading-[1.02] tracking-[-0.01em] text-paper">
          {HERO.headline}
        </h1>
        <p className="rise rise-2 mt-5 max-w-[28ch] text-balance text-[clamp(1.15rem,2vw,1.5rem)] leading-snug text-paper/90">
          {HERO.subhead}
        </p>
        <div className="rise rise-2 mt-9 flex flex-wrap items-center gap-3">
          <Button href={CLOSING.href}>Book a Free Intro Call</Button>
        </div>
      </div>
    </section>
  );
}
