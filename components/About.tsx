import { ABOUT } from "@/lib/content";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

export default function About() {
  const { photo } = ABOUT;
  return (
    <section id="about" className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-page items-start gap-10 px-7 py-16 max-sm:px-5 max-sm:py-12 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-14 md:py-24">
        <Reveal dir="left" className="mx-auto w-full max-w-[340px] md:mx-0">
          <div className="relative">
            <svg
              viewBox="0 0 340 330"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
              aria-hidden="true"
              focusable="false"
              preserveAspectRatio="none"
            >
              <rect
                x="3"
                y="3"
                width="334"
                height="324"
                rx="30"
                pathLength={1}
                className="draw fill-none stroke-moss"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="relative block aspect-[363/342] w-full rounded-[22px] object-cover shadow-soft"
            />
          </div>
        </Reveal>

        <Reveal dir="right">
          <p className="font-mono text-eyebrow font-semibold uppercase text-rust">{ABOUT.role}</p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1.05] tracking-[-0.005em] text-ink">
            {ABOUT.name}
          </h2>
          <div className="mt-6 grid max-w-[60ch] gap-4">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-copy text-ink">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-5 text-copy font-medium text-muted">{ABOUT.location}</p>

          <div className="mt-9">
            <h3 className="mb-3.5 font-mono text-eyebrow font-semibold uppercase text-muted">
              {ABOUT.credentialsLabel}
            </h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {ABOUT.credentials.map((credential) => (
                <li
                  key={credential}
                  className="rounded-full border border-line bg-card px-4 py-2 font-mono text-eyebrow font-semibold uppercase text-ink"
                >
                  {credential}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 max-w-[60ch] rounded-panel border border-line bg-card p-6 shadow-soft sm:p-7">
            <p className="mb-5 text-copy text-ink">{ABOUT.book.text}</p>
            <Button href={ABOUT.book.href}>{ABOUT.book.cta}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
