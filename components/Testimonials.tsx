import { TESTIMONIALS } from "@/lib/content";
import Reveal from "@/components/Reveal";

/** Renders nothing until real, permissioned quotes are added in lib/content.ts. */
export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section className="bg-paper-2">
      <div className="mx-auto max-w-page px-7 py-16 max-sm:px-5 max-sm:py-12 md:py-24">
        <p className="font-mono text-eyebrow font-semibold uppercase text-rust">What climbers say</p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} dir={i % 2 === 0 ? "left" : "right"}>
              <figure className="m-0 h-full rounded-panel border border-line bg-card p-7 shadow-soft">
                <blockquote className="m-0 font-display text-[1.35rem] leading-snug text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-small font-semibold text-muted">
                  {t.name}
                  {t.place ? `, ${t.place}` : ""}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
