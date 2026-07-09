"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Section, SectionHead, TwistDivider } from "@/components/ui";
import { site, story, menu } from "@/content/site";

/* ── 01 · Signature Collection ─────────────────────────────── */

const signature = [
  {
    title: "Cake in a Can",
    line: "Layered desserts, sealed like a secret.",
    image: "/images/cake-in-a-can.jpg",
    href: "/menu#cake",
  },
  {
    title: "Matcha Mania",
    line: "Stone-ground green, whisked slow.",
    image: "/images/matcha.jpg",
    href: "/menu#matcha",
  },
  {
    title: "Summer Sips",
    line: "Fleeting flavors for the khareef air.",
    image: "/images/drinks-trio.jpg",
    href: "/menu#summer",
  },
];

export function SignatureCollection() {
  return (
    <Section className="bg-cream">
      <SectionHead
        eyebrow="The Signature Collection"
        title="Three reasons people cross the city."
      />
      <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
        {signature.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <Link href={s.href} className="group block">
              <div className="img-zoom rounded-[2px] aspect-[3/4] bg-beige-soft">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between">
                <h3 className="text-2xl font-light tracking-tight">{s.title}</h3>
                <span className="eyebrow group-hover:text-ink transition-colors">
                  View →
                </span>
              </div>
              <p className="mt-1.5 text-ink/55 font-light">{s.line}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── 02 · Our Story preview ────────────────────────────────── */

export function StoryPreview() {
  return (
    <Section className="bg-beige-soft">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <Reveal className="relative">
          <div className="img-zoom rounded-[2px] aspect-[4/5]">
            <img
              src={story.image}
              alt={`${story.founders}, founders of TW2IST`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p
            className="font-accent text-4xl md:text-5xl text-ink/70 absolute -bottom-6 -right-2 md:-right-8 rotate-[-4deg]"
            aria-hidden
          >
            two friends
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">Our Story</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">{story.headline}</h2>
          <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-ink/70">
            {story.paragraphs[0]}
          </p>
          <Link href="/story" className="link-draw mt-10 inline-block text-[13px] uppercase tracking-widest2">
            Read the whole story
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}

/* ── 03 · Featured Drinks ──────────────────────────────────── */

const featured = [
  { name: "Signature Americano", price: 1.5, image: "/images/signature-americano.jpg", note: "Citrus-kissed, served over a single clear cube." },
  { name: "V60 Cold", price: 1.6, image: "/images/cold-brew-pour.jpg", note: "Hand-poured, patient, impossibly clean." },
  { name: "Classic Matcha Fluff", price: 1.5, image: "/images/matcha.jpg", note: "Ceremonial green under a cloud of cream." },
  { name: "Sunset Ice Tea", price: 1.4, image: "/images/thai-tea-can.jpg", note: "Amber layers that taste like golden hour." },
];

export function FeaturedDrinks() {
  return (
    <Section>
      <SectionHead
        eyebrow="Featured Drinks"
        title="Poured with patience."
        accent="what we're loving right now"
      />
      <div className="mt-16 grid grid-cols-2 gap-5 md:gap-8 lg:grid-cols-4">
        {featured.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.1}>
            <div className="group">
              <div className="img-zoom rounded-[2px] aspect-[3/4]">
                <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-normal leading-snug">{d.name}</h3>
                <span className="text-ink/50 text-sm shrink-0">{d.price.toFixed(1)} {site.currency}</span>
              </div>
              <p className="mt-1 text-sm font-light text-ink/50 leading-relaxed">{d.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14 text-center">
        <Link href="/menu" className="btn btn-solid">See the full menu</Link>
      </Reveal>
    </Section>
  );
}

/* ── 04 · Cake in a Can ────────────────────────────────────── */

export function CakeInACan() {
  const cakes = menu.find((c) => c.id === "cake")!.items;
  return (
    <Section className="bg-blush/40">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <Reveal>
          <p className="eyebrow">House Icon</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">Cake in a Can</h2>
          <p className="mt-3 font-accent text-3xl text-ink/60">open with a pop</p>
          <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-ink/70">
            Sponge, cream and fruit layered by hand and sealed in a can — dessert
            made to travel, to gift, or to keep entirely to yourself.
          </p>
          <ul className="mt-10 space-y-4 max-w-sm">
            {cakes.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between border-b border-ink/10 pb-3">
                <span className="font-light text-lg">{c.name}</span>
                <span className="text-ink/50 text-sm">{c.price.toFixed(1)} {site.currency}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15} className="img-zoom rounded-[2px] aspect-[4/5]">
          <img
            src="/images/cake-in-a-can.jpg"
            alt="Three layered cakes in cans"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>
      </div>
    </Section>
  );
}

/* ── 05 · Loyalty strip ────────────────────────────────────── */

const loyaltyPoints = [
  { k: "Earn", v: "Points with every purchase — every cup counts." },
  { k: "No minimum", v: "There's no threshold. Points are yours from day one." },
  { k: "Redeem", v: "Whenever you want. Your points, your timing." },
];

export function LoyaltyStrip() {
  return (
    <Section className="bg-ink text-cream">
      <Reveal className="flex flex-col items-center gap-4 text-center">
        <p className="text-[11px] uppercase tracking-widest2 font-medium text-cream/50">Loyalty</p>
        <h2 className="display text-4xl md:text-6xl max-w-3xl">Kept simple, like a promise.</h2>
      </Reveal>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {loyaltyPoints.map((p, i) => (
          <Reveal key={p.k} delay={i * 0.12}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-[2px] border border-cream/15 p-10"
            >
              <p className="font-accent text-3xl text-blush">{p.k}</p>
              <p className="mt-4 font-light text-cream/75 leading-relaxed">{p.v}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14 text-center">
        <Link href="/loyalty" className="btn btn-blush">How it works</Link>
      </Reveal>
    </Section>
  );
}

/* ── Divider export for the page ───────────────────────────── */
export { TwistDivider };
