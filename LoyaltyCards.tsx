"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Section } from "@/components/ui";
import { site } from "@/content/site";

const cards = [
  {
    step: "Earn",
    title: "Points with every purchase",
    body: "Every coffee, every cake, every quiet evening — each one quietly adds to your balance. Nothing to remember, nothing to activate.",
  },
  {
    step: "Keep",
    title: "No minimum, ever",
    body: "There is no threshold to reach before your points mean something. From your very first cup, they're already yours.",
  },
  {
    step: "Redeem",
    title: "Whenever you want",
    body: "Trade points for your favorites on your own schedule. Tonight, next month, someday — the choice stays with you.",
  },
];

export default function LoyaltyCards() {
  return (
    <>
      <Section className="!pt-0">
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.step} delay={i * 0.12} className="h-full">
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full overflow-hidden rounded-[2px] border border-ink/10 bg-cream p-10 md:p-12"
              >
                {/* blush wash rises softly on hover */}
                <div
                  className="absolute inset-x-0 bottom-0 h-0 bg-blush/35 transition-all duration-700 ease-out group-hover:h-full"
                  aria-hidden
                />
                <div className="relative">
                  <p className="font-accent text-4xl text-blush brightness-90">{c.step}</p>
                  <h2 className="mt-5 text-2xl font-light tracking-tight leading-snug">
                    {c.title}
                  </h2>
                  <p className="mt-4 font-light leading-relaxed text-ink/60">{c.body}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 text-center max-w-xl mx-auto">
          <p className="text-lg font-light text-ink/65 leading-relaxed">
            Joining takes one visit. Ask at the counter, or message us and we&apos;ll
            set you up before your drink is ready.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Message us on WhatsApp
            </a>
            <Link href="/visit" className="btn btn-blush">
              Visit the café
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
