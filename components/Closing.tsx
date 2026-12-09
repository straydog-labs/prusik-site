import { CLOSING } from "@/lib/content";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

export default function Closing() {
  return (
    <section className="bg-forest text-paper">
      <Reveal className="mx-auto max-w-[760px] px-7 py-16 text-center max-sm:px-5 max-sm:py-14 md:py-24">
        <h2 className="text-balance font-display text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.1] text-paper">
          {CLOSING.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-balance text-copy text-paper/80">{CLOSING.text}</p>
        <div className="mt-8">
          <Button href={CLOSING.href}>{CLOSING.cta}</Button>
        </div>
      </Reveal>
    </section>
  );
}
