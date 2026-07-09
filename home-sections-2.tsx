"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Reveal, Section, SectionHead } from "@/components/ui";
import { site, instagramPosts } from "@/content/site";

/* ── 06 · Instagram — six curated posts, elegant masonry ───── */

export function InstagramSection() {
  return (
    <Section>
      <SectionHead
        eyebrow="From the Feed"
        title="Moments worth a slow scroll."
        accent={site.instagramHandle}
      />
      <div className="mt-16 columns-2 md:columns-3 gap-5 md:gap-7 [column-fill:_balance]">
        {instagramPosts.map((p, i) => (
          <Reveal key={p.src} delay={(i % 3) * 0.1} className="mb-5 md:mb-7 break-inside-avoid">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block img-zoom rounded-[2px]"
              aria-label={`${p.alt} — open Instagram`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className={`w-full object-cover ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-square"}`}
              />
              <span className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-ink/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-cream text-sm tracking-wide">{p.alt}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14 text-center">
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid"
        >
          Follow {site.instagramHandle}
        </a>
      </Reveal>
    </Section>
  );
}

/* ── 07 · Visit strip ──────────────────────────────────────── */

export function VisitStrip() {
  return (
    <Section className="bg-beige-soft">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <Reveal className="img-zoom rounded-[2px] aspect-[4/5] order-last md:order-first">
          <img
            src="/images/interior-seating.jpg"
            alt="Window seating inside TW2IST"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={0.12}>
          <p className="eyebrow">Visit Us</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">
            Evenings were made for this.
          </h2>
          <dl className="mt-10 space-y-6 max-w-sm">
            <div className="flex items-baseline justify-between border-b border-ink/10 pb-4">
              <dt className="eyebrow">Hours</dt>
              <dd className="font-light text-lg text-right">
                {site.hours.days} · {site.hours.time}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-b border-ink/10 pb-4">
              <dt className="eyebrow">Find us</dt>
              <dd className="font-light text-lg text-right">{site.address}</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Open in Maps
            </a>
            <Link href="/visit" className="btn btn-blush">
              All the details
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
