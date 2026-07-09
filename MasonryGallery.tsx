"use client";

/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/ui";
import { gallery } from "@/content/site";

export default function MasonryGallery() {
  return (
    <div className="mx-auto max-w-editorial px-6 md:px-10 pb-28 md:pb-40">
      <div className="columns-2 md:columns-3 gap-6 md:gap-10 [column-fill:_balance]">
        {gallery.map((g, i) => (
          <Reveal
            key={g.src}
            delay={(i % 3) * 0.08}
            className="mb-6 md:mb-10 break-inside-avoid"
          >
            <figure className="group">
              <div className="img-zoom rounded-[2px]">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover ${g.tall ? "aspect-[3/4.4]" : "aspect-[4/4.2]"}`}
                />
              </div>
              <figcaption className="mt-3 text-sm font-light text-ink/45 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {g.alt}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
