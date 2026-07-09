import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Reveal, Section } from "@/components/ui";
import { story, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: `${story.headline} — how ${story.founders} built ${site.name} in ${site.city}.`,
};

export default function StoryPage() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title={story.headline} accent="Salalah, Oman" />

      <Section className="!pt-0">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10 lg:gap-16 items-start">
          {/* Large editorial founders photograph */}
          <Reveal className="md:col-span-7 md:sticky md:top-28">
            <figure className="img-zoom rounded-[2px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.image}
                alt={`${story.founders}, founders of ${site.name}`}
                className="w-full aspect-[4/5] object-cover"
              />
            </figure>
            <figcaption className="mt-4 flex items-baseline justify-between">
              <span className="eyebrow">{story.founders}</span>
              <span className="font-accent text-2xl text-ink/50">the beginning</span>
            </figcaption>
          </Reveal>

          {/* Minimal magazine copy */}
          <div className="md:col-span-5 md:pt-10">
            {story.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={`font-light leading-relaxed text-ink/75 ${
                    i === 0
                      ? "text-2xl md:text-[26px] leading-snug text-ink first-letter:font-accent first-letter:text-6xl first-letter:mr-2 first-letter:float-left first-letter:leading-[0.8]"
                      : "mt-8 text-lg"
                  }`}
                >
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.4}>
              <p className="mt-14 border-l-2 border-blush pl-6 font-accent text-3xl md:text-4xl leading-snug text-ink/80">
                {story.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
