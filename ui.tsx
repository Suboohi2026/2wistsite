"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Fade-and-rise on scroll into view. Used everywhere; kept subtle. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Section shell with generous, consistent breathing room. */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-24 md:py-36 ${className}`}>
      <div className="mx-auto max-w-editorial px-6 md:px-10">{children}</div>
    </section>
  );
}

/** The signature: a single blush twist — quiet, drawn on scroll. */
export function TwistDivider({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`flex justify-center ${className}`} aria-hidden>
      <svg width="72" height="12" viewBox="0 0 72 12" fill="none">
        <motion.path
          d="M2 6 Q 11 1, 20 6 T 38 6 T 56 6 T 74 6"
          stroke="#FFCDCE"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}

/** Eyebrow + headline pairing used at the top of most sections. */
export function SectionHead({
  eyebrow,
  title,
  accent,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display text-4xl md:text-6xl max-w-3xl">{title}</h2>
      {accent && (
        <p className="font-accent text-2xl md:text-3xl text-ink/60 mt-1">{accent}</p>
      )}
    </Reveal>
  );
}
