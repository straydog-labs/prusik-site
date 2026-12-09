import type { Service } from "@/lib/content";
import Button from "@/components/Button";

type Props = {
  service: Service;
  className?: string;
};

export default function ServicePanel({ service, className = "" }: Props) {
  const { pricing } = service;
  const hasPhoto = Boolean(service.photo);
  return (
    <article
      id={service.id}
      data-panel
      className={`scroll-mt-20 grid overflow-hidden rounded-panel border border-line bg-card shadow-soft ${
        hasPhoto
          ? "lg:grid-cols-[minmax(250px,30%)_minmax(0,1fr)_320px]"
          : "lg:grid-cols-[minmax(0,1fr)_300px]"
      } ${className}`}
    >
      {service.photo ? (
        <div className="relative aspect-[3/2] overflow-hidden bg-paper-2 lg:aspect-auto">
          <img
            src={service.photo.src}
            alt={service.photo.alt}
            loading="lazy"
            style={service.photo.position ? { objectPosition: service.photo.position } : undefined}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div className="p-6 sm:p-8 lg:px-9 lg:py-8">
        <h3 className="font-display text-[clamp(1.6rem,2.2vw,2rem)] leading-tight tracking-[-0.005em] text-ink">
          {service.title}
        </h3>
        {service.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3 max-w-[56ch] text-copy text-ink">
            {paragraph}
          </p>
        ))}
        <ul className="mt-5 grid list-none gap-3.5 p-0">
          {service.points.map((point) => (
            <li key={point.label} className="max-w-[56ch] text-small text-ink/90">
              <span className="mb-0.5 block font-mono text-eyebrow font-semibold uppercase text-rust">
                {point.label}
              </span>
              {point.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-between gap-6 border-t border-line bg-paper/60 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-7">
        <div>
          {pricing.kind === "grid" ? (
            <dl className="m-0 divide-y divide-line">
              {pricing.cells.map((cell) => (
                <div
                  key={`${cell.amount}-${cell.cap}`}
                  className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <dd className="m-0 font-display text-[1.6rem] leading-none tabular-nums text-rust">
                    {cell.amount}
                  </dd>
                  <dt className="max-w-[13ch] text-right font-mono text-[0.72rem] uppercase leading-snug tracking-[0.05em] text-muted">
                    {cell.cap}
                  </dt>
                </div>
              ))}
            </dl>
          ) : null}

          {pricing.kind === "single" ? (
            <div>
              <div className="font-display text-[clamp(1.9rem,2.6vw,2.3rem)] leading-none tracking-[-0.005em] tabular-nums text-rust">
                {pricing.amount}
              </div>
              <div className="mt-2.5 font-mono text-[0.75rem] uppercase leading-snug tracking-[0.05em] text-muted">
                {pricing.cap}
              </div>
              {pricing.note ? (
                <p className="mt-3.5 text-[0.95rem] leading-relaxed text-muted">{pricing.note}</p>
              ) : null}
            </div>
          ) : null}

          {pricing.kind === "list" ? (
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.05em] text-muted">
                {pricing.caption}
              </p>
              <dl className="m-0 mt-3 divide-y divide-line">
                {pricing.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="text-small text-ink">{row.label}</dt>
                    <dd className="m-0 whitespace-nowrap font-display text-[1.35rem] leading-none tabular-nums text-rust">
                      {row.amount}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {pricing.kind === "contact" ? (
            <div className="font-display text-[1.5rem] leading-tight text-rust">
              {pricing.amount}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col items-start gap-3">
          <Button href={service.cta.href}>{service.cta.label}</Button>
          {service.secondary ? (
            <a
              href={service.secondary.href}
              {...(service.secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-[0.95rem] font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-rust"
            >
              {service.secondary.label}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
