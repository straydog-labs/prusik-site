import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
  className?: string;
  /** Opens in a new tab (for links that leave the site). */
  external?: boolean;
};

const arrow = (
  <svg
    viewBox="0 0 20 20"
    width="18"
    height="18"
    aria-hidden="true"
    focusable="false"
    className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
  >
    <path
      d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Button({ href, children, variant = "solid", className = "", external = false }: Props) {
  const base =
    "group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 font-body text-[1rem] font-semibold no-underline transition-colors duration-150 motion-reduce:transition-none";
  const look =
    variant === "solid"
      ? "bg-rust text-[#FFF8EE] hover:bg-rust-dark"
      : variant === "light"
        ? "border border-paper/45 text-paper hover:border-paper hover:bg-paper/10"
        : "border border-ink/25 text-ink hover:border-ink/60 hover:bg-card";
  return (
    <a
      href={href}
      className={`${base} ${look} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {variant === "solid" ? arrow : null}
    </a>
  );
}
