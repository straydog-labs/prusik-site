import { RWW } from "@/lib/content";

type Props = {
  /** "dark" = brown band with cream logo (default); "light" = sand band with dark logo. */
  tone?: "light" | "dark";
};

/** The Warrior's Way network highlight: logo, the method's 25+ years, and John's place in the network. */
export default function RwwBand({ tone = "dark" }: Props) {
  const dark = tone === "dark";
  return (
    <section
      aria-label="The Warrior's Way"
      className={dark ? "bg-forest text-paper" : "border-y border-line bg-paper-2 text-ink"}
    >
      <div className="mx-auto flex max-w-page flex-col items-center px-7 py-12 text-center max-sm:px-5 md:py-16">
        <img
          src={dark ? "/images/rww-logo-light.png" : "/images/rww-logo-dark.png"}
          alt={RWW.logoAlt}
          width={640}
          height={597}
          className="h-[104px] w-auto md:h-[128px]"
        />
        <p className="mt-6 font-body text-[clamp(0.95rem,1.9vw,1.3rem)] font-medium uppercase tracking-[0.22em]">
          {RWW.years}
        </p>
        <span aria-hidden="true" className={`mt-5 h-px w-24 ${dark ? "bg-sand/70" : "bg-ink/30"}`} />
        <p className={`mt-5 max-w-[46ch] text-balance text-copy ${dark ? "text-paper/85" : "text-muted"}`}>
          {RWW.line}
        </p>
      </div>
    </section>
  );
}
