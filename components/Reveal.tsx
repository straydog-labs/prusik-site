"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
  /** Where the block slides in from. */
  dir?: "up" | "left" | "right";
};

/**
 * Content is always visible in the server-rendered page. Only after hydration
 * do blocks that start below the fold get hidden, then slide in as they
 * scroll into view.
 */
export default function Reveal({
  children,
  className = "",
  id,
  as = "div",
  dir = "up",
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;

    const belowFold = node.getBoundingClientRect().top > window.innerHeight * 0.92;
    if (!belowFold) return;

    node.classList.add("reveal-wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("reveal-in");
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [reduce]);

  const Tag = as;
  return (
    <Tag
      id={id}
      data-dir={dir}
      ref={(node) => {
        ref.current = node;
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
