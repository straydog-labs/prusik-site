import type { Metadata } from "next";
import Footer from "@/components/Footer";
import IntakeForm from "@/components/IntakeForm";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Get started — ${SITE.wordmark}`,
  description: "Tell me what you want to work on, then pick a time for a free 15-minute call.",
};

export default function Start() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-7 max-sm:px-5">
          <a href="/" className="flex min-w-0 items-baseline gap-2.5 no-underline">
            <span className="font-display text-[1.7rem] leading-none tracking-[0.01em] text-ink">
              {SITE.wordmark}
            </span>
            <span className="hidden font-mono text-eyebrow font-semibold uppercase text-rust min-[520px]:inline">
              {SITE.subtitle}
            </span>
          </a>
          <a href="/" className="text-[1rem] font-medium text-muted no-underline hover:text-ink">
            Back to site
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-[680px] px-7 pb-20 pt-12 max-sm:px-5 max-sm:pt-8">
        <p className="mb-4 font-mono text-eyebrow font-semibold uppercase text-rust">Get started</p>
        <h1 className="text-balance font-display text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.05] text-ink">
          Tell me about you.
        </h1>
        <p className="mt-4 max-w-[52ch] text-copy text-muted">
          Takes a minute. I read this before we talk, so the call is useful. Then you pick a time.
        </p>
        <IntakeForm />
      </main>
      <Footer />
    </>
  );
}
