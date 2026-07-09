"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TwistDivider } from "@/components/ui";

export default function PageHeader({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <header className="pt-40 pb-20 md:pt-52 md:pb-28 text-center px-6">
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="eyebrow"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="display mt-5 text-5xl md:text-7xl"
      >
        {title}
      </motion.h1>
      {accent && (
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 font-accent text-3xl md:text-4xl text-ink/55"
        >
          {accent}
        </motion.p>
      )}
      <TwistDivider className="mt-8" />
    </header>
  );
}
