import type { Metadata } from "next";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import { CLINIC, RRG_SESSIONS } from "@/lib/clinic";
import { START } from "@/lib/content";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `${CLINIC.title}: Red River Gorge — ${SITE.wordmark}`,
  description: `${CLINIC.title}, ${CLINIC.place}. ${CLINIC.dates}. ${CLINIC.price} per person.`,
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5 text-copy text-ink">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="font-mono text-eyebrow font-semibold uppercase text-rust">{children}</h2>
  );
}

export default function RrgClinic() {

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
          <a
            href="#register"
            className="inline-flex min-h-[42px] items-center rounded-full bg-rust px-5 text-[0.95rem] font-semibold text-[#FFF8EE] no-underline transition-colors duration-150 hover:bg-rust-dark motion-reduce:transition-none"
          >
            Register
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-page px-7 pb-8 pt-14 max-sm:px-5 max-sm:pt-10 md:pt-20">
          <p className="rise mb-5 font-mono text-eyebrow font-semibold uppercase text-rust">
            {CLINIC.place}
          </p>
          <div className="flex items-center gap-4 sm:gap-7">
            <img
              src="/images/rww-logo-dark.png"
              alt="The Warrior's Way logo"
              width={640}
              height={597}
              className="rise rise-1 h-[72px] w-auto shrink-0 sm:h-[112px] lg:h-[132px]"
            />
            <h1 className="rise rise-1 max-w-[18ch] font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.05] tracking-[-0.005em] text-ink">
              {CLINIC.title}
            </h1>
          </div>
          <p className="rise rise-2 mt-5 text-[1.25rem] font-semibold text-ink">{CLINIC.dates}</p>
        </section>

        <section className="mx-auto grid max-w-page items-start gap-10 px-7 pb-20 max-sm:px-5 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div className="space-y-10">
            <p className="max-w-[58ch] text-[1.3rem] leading-[1.55] text-ink">{CLINIC.intro}</p>

            <div>
              <Heading>{CLINIC.topicsLabel}</Heading>
              <dl className="mt-3 space-y-4">
                {CLINIC.topics.map((t) => (
                  <div key={t.label}>
                    <dt className="font-display text-[1.25rem] text-ink">{t.label}</dt>
                    <dd className="text-copy text-muted">{t.text}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <Heading>{CLINIC.whoLabel}</Heading>
              <p className="mt-3 max-w-[58ch] text-copy text-ink">{CLINIC.who}</p>
            </div>

            <div>
              <Heading>{CLINIC.needLabel}</Heading>
              <BulletList items={CLINIC.need} />
            </div>

            <div>
              <Heading>{CLINIC.detailsLabel}</Heading>
              <BulletList items={CLINIC.details} />
            </div>

            <p className="max-w-[58ch] text-small text-muted">{CLINIC.risk}</p>
            <p className="text-small font-semibold text-ink">{CLINIC.led}</p>
          </div>

          <aside id="register" className="scroll-mt-24 rounded-panel bg-card p-7 shadow-soft lg:sticky lg:top-24">
            <p className="font-display text-[2.6rem] leading-none text-rust">
              {CLINIC.price}
            </p>
            <p className="mt-2 font-mono text-eyebrow uppercase text-muted">{CLINIC.priceCap}</p>
            <p className="mt-5 text-small text-muted">{CLINIC.place}</p>
            <div className="mt-4 grid gap-4">
              {RRG_SESSIONS.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{r.dates}</p>
                    <p className="text-small text-muted">{r.days}</p>
                  </div>
                  <Button href={r.registerUrl || START(r.id)} className="shrink-0 !px-5">
                    Register
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-eyebrow font-semibold uppercase text-rust">
                {CLINIC.refundLabel}
              </p>
              <p className="mt-2 text-small text-muted">{CLINIC.refund}</p>
            </div>
            <p className="mt-5 text-small text-muted">
              Questions:{" "}
              <a
                href={`mailto:${CLINIC.email}`}
                className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-rust"
              >
                {CLINIC.email}
              </a>
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
