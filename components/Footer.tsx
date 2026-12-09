import { FOOTER } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2 py-8">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-7 text-[0.95rem] text-muted max-sm:px-5">
        <div>{FOOTER.legal}</div>
        <div>
          <a
            href={FOOTER.mailto}
            className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-rust"
          >
            {FOOTER.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
