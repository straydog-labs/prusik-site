"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT, NAV, SITE } from "@/lib/content";

export default function Header() {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);

  // Highlight the section you're in, and show how far down the page you are.
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) cur = id;
      }
      setActive((prev) => (prev === cur ? prev : cur));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-7 max-sm:px-5">
        <a href="#top" className="flex min-w-0 items-baseline gap-2.5 no-underline">
          <span className="font-display text-[1.7rem] leading-none tracking-[0.01em] text-ink">
            {SITE.wordmark}
          </span>
          <span className="hidden font-mono text-eyebrow font-semibold uppercase text-rust min-[520px]:inline">
            {SITE.subtitle}
          </span>
        </a>
        <nav aria-label="On this page" className="flex items-center gap-6 max-sm:gap-4">
          {NAV.map((item) => {
            const on = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={on ? "location" : undefined}
                className={`border-b-2 py-1 text-[1rem] font-medium no-underline transition-colors duration-150 motion-reduce:transition-none ${
                  on ? "border-rust text-ink" : "border-transparent text-muted hover:border-rust/50 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={ABOUT.book.href}
            className="hidden min-h-[42px] items-center rounded-full bg-rust px-5 text-[0.95rem] font-semibold text-[#FFF8EE] no-underline transition-colors duration-150 hover:bg-rust-dark sm:inline-flex"
          >
            {ABOUT.book.cta}
          </a>
        </nav>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-transparent">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-rust/70" />
      </div>
    </header>
  );
}
