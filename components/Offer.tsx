"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { OFFER, SERVICES } from "@/lib/content";
import ClinicsPanel from "@/components/ClinicsPanel";
import ServicePanel from "@/components/ServicePanel";

/**
 * "What I offer": four tabs. Click one and its details slide in below, so
 * everything you sell is a click away without scrolling the page.
 */
export default function Offer() {
  const [active, setActive] = useState(0);
  const dir = useRef(1);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(i: number, focus = false) {
    const next = Math.max(0, Math.min(OFFER.length - 1, i));
    dir.current = next >= active ? 1 : -1;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  }

  // Deep link: /#clinics, /#personal-coaching ...
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      const i = OFFER.findIndex((o) => o.id === id);
      if (i >= 0) {
        setActive(i);
        document.getElementById("offer")?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const current = OFFER[active];
  const service = SERVICES.find((s) => s.id === current.id);

  return (
    <section id="offer" className="scroll-mt-16 border-b border-line bg-paper">
      <div className="mx-auto max-w-page px-7 py-10 max-sm:px-5 max-sm:py-8 md:py-14">
        <h2 className="font-mono text-eyebrow font-semibold uppercase text-rust">What I offer</h2>

        <div
          role="tablist"
          aria-label="What I offer"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              select(active + 1, true);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              select(active - 1, true);
            }
          }}
          className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OFFER.map((o, i) => {
            const on = i === active;
            return (
              <button
                key={o.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${o.id}`}
                aria-selected={on}
                aria-controls={`panel-${o.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                className={`rounded-[14px] border-t-[3px] px-4 pb-4 pt-3.5 text-left transition-colors duration-150 ${
                  on
                    ? "border-rust bg-card shadow-soft"
                    : "border-ink/15 hover:border-rust/60 hover:bg-card/60"
                }`}
              >
                <span
                  className={`block font-display text-[1.25rem] leading-tight ${on ? "text-rust" : "text-ink"}`}
                >
                  {o.title}
                </span>
                <span className="mt-1.5 block text-small text-muted">{o.line}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 48 * dir.current }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -48 * dir.current }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {current.id === "clinics" ? <ClinicsPanel /> : service ? <ServicePanel service={service} /> : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
