import { PULL_QUOTE } from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function PullQuote() {
  return (
    <section className="bg-paper">
      <Reveal className="mx-auto max-w-[900px] px-7 py-14 text-center max-sm:px-5 max-sm:py-10 md:py-20">
        <p className="mb-5 font-mono text-eyebrow font-semibold uppercase text-rust">What you gain</p>
        <p className="mx-auto max-w-[30ch] text-balance font-display text-[clamp(1.7rem,3.6vw,2.7rem)] leading-[1.25] text-ink">
          {PULL_QUOTE}
        </p>
      </Reveal>
    </section>
  );
}
