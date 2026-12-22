"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CLINIC, FALLING, ONSIGHT, RRG_SESSIONS } from "@/lib/clinic";
import { START } from "@/lib/content";
import Button from "@/components/Button";

type Slide = { id: string; label: string; node: React.ReactNode };

/** The Falling & Commitment panel: photo and pitch, then the upcoming dates as swipeable slides. */
export default function ClinicsPanel() {
  const { photo } = CLINIC;
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slides: Slide[] = [
    {
      id: "onsight",
      label: "Knoxville · Jan",
      node: (
        <div>
          <p className="font-mono text-eyebrow font-semibold uppercase text-muted">Knoxville, TN</p>
          <h3 className="mt-1 font-display text-[1.7rem] leading-tight">Onsight Rock Gym</h3>
          <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-x-6 gap-y-1 p-0 text-[1.05rem] font-semibold text-ink">
            {ONSIGHT.dates.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="mt-5">
            <Button href={ONSIGHT.registerUrl} external>
              {ONSIGHT.cta}
            </Button>
          </div>
          <p className="mt-3 text-small text-muted">{ONSIGHT.help}</p>
        </div>
      ),
    },
    ...RRG_SESSIONS.map((r) => ({
      id: r.id,
      label: "Red River Gorge · Nov",
      node: (
        <div>
          <p className="font-mono text-eyebrow font-semibold uppercase text-muted">{CLINIC.place}</p>
          <h3 className="mt-1 font-display text-[1.7rem] leading-tight">{r.dates}</h3>
          <p className="mt-3 text-[1.05rem] font-semibold text-ink">
            5 days · {r.price} per person
          </p>
          <p className="text-small text-muted">Small group: 4 to 6 climbers.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href={r.registerUrl || START(r.id)} external={Boolean(r.registerUrl)}>
              Register
            </Button>
            <a
              href="/rrg-clinic/"
              className="text-[0.95rem] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-rust"
            >
              Details
            </a>
          </div>
        </div>
      ),
    })),
  ];

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const goTo = useCallback(
    (i: number) => {
      const el = scroller.current;
      if (!el) return;
      const idx = Math.max(0, Math.min(slides.length - 1, i));
      el.scrollTo({ left: idx * el.clientWidth, behavior: reduced() ? "auto" : "smooth" });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [slides.length],
  );

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
      setActive((p) => (p === idx ? p : idx));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-panel bg-forest text-paper">
      <div
        className={`grid gap-8 p-6 sm:p-8 lg:gap-12 lg:p-10 ${
          photo ? "lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]" : ""
        }`}
      >
        {photo ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-forest-2 lg:aspect-auto lg:min-h-[440px]">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[30%_38%]"
            />
          </div>
        ) : null}

        <div className="min-w-0">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src="/images/rww-logo-light.png"
              alt="The Warrior's Way logo"
              width={640}
              height={597}
              className="h-[64px] w-auto shrink-0 sm:h-[84px]"
            />
            <h2 className="text-balance font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05] text-paper">
              {FALLING.title}
            </h2>
          </div>
          <p className="mt-4 max-w-[56ch] text-copy text-paper/85">{FALLING.lede}</p>
          <ul className="mt-5 grid max-w-[56ch] list-none gap-2 p-0">
            {FALLING.benefits.map((b) => (
              <li key={b} className="flex gap-3 text-copy text-paper">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-panel bg-paper p-5 text-ink sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-eyebrow font-semibold uppercase text-rust">
                {FALLING.upcomingLabel}
              </p>
              <div className="flex gap-2" role="group" aria-label="Choose a clinic date">
                {(["prev", "next"] as const).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    aria-label={dir === "prev" ? "Previous dates" : "Next dates"}
                    onClick={() => goTo(active + (dir === "prev" ? -1 : 1))}
                    disabled={dir === "prev" ? active === 0 : active === slides.length - 1}
                    className="grid h-10 w-10 place-items-center rounded-full border border-ink/25 text-ink transition-colors hover:bg-card disabled:opacity-30"
                  >
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                      <path
                        d={dir === "prev" ? "M16 10H5m4.5-4.5L5 10l4.5 4.5" : "M4 10h11m-4.5-4.5L15 10l-4.5 4.5"}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Upcoming clinics">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => goTo(i)}
                  className={`rounded-full border px-3 py-1 text-[0.82rem] font-semibold transition-colors ${
                    active === i ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:bg-card"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div
              ref={scroller}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  goTo(active + 1);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  goTo(active - 1);
                }
              }}
              className="no-scrollbar mt-5 flex snap-x snap-mandatory items-stretch overflow-x-auto overscroll-x-contain outline-none"
            >
              {slides.map((s) => (
                <div key={s.id} role="tabpanel" className="w-full shrink-0 snap-start pr-1">
                  {s.node}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[FALLING.private, FALLING.host].map((x) => (
              <div key={x.title} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <div>
                  <h3 className="font-display text-[1.2rem] leading-tight text-paper">{x.title}</h3>
                  <p className="mt-1 text-small text-paper/75">{x.text}</p>
                </div>
                <Button href={START(x.service)} variant="light">
                  {x.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
