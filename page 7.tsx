import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Reveal, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description: `Find ${site.name} in ${site.city} — open ${site.hours.days.toLowerCase()}, ${site.hours.time}.`,
};

const actions = [
  { label: "WhatsApp", value: site.whatsappNumber, href: site.whatsappUrl },
  { label: "Instagram", value: site.instagramHandle, href: site.instagramUrl },
  { label: "Call us", value: site.whatsappNumber, href: `tel:${site.phone}` },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function VisitPage() {
  return (
    <>
      <PageHeader eyebrow="Visit Us" title="Come as you are." accent="we'll pour the rest" />

      <Section className="!pt-0">
        <div className="grid gap-14 md:grid-cols-2 md:gap-16 lg:gap-24 items-start">
          {/* Storefront */}
          <Reveal className="img-zoom rounded-[2px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/storefront.jpg"
              alt="TW2IST storefront glowing at dusk"
              className="w-full aspect-[4/5] object-cover"
            />
          </Reveal>

          <div>
            {/* Hours */}
            <Reveal>
              <p className="eyebrow">Opening Hours</p>
              <p className="display mt-4 text-4xl md:text-5xl">{site.hours.days}</p>
              <p className="mt-2 font-accent text-3xl text-ink/55">{site.hours.time}</p>
            </Reveal>

            {/* Address + map */}
            <Reveal delay={0.1} className="mt-12">
              <p className="eyebrow">Where</p>
              <p className="mt-3 text-xl font-light">{site.address}</p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid mt-6"
              >
                Open in Google Maps
              </a>
            </Reveal>

            {/* Contact buttons */}
            <Reveal delay={0.2} className="mt-14">
              <p className="eyebrow">Say hello</p>
              <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {actions.map((a) => (
                  <li key={a.label}>
                    <a
                      href={a.href}
                      target={a.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-5"
                    >
                      <span className="text-[13px] uppercase tracking-widest2 text-ink/50 group-hover:text-ink transition-colors">
                        {a.label}
                      </span>
                      <span className="link-draw text-lg font-light">{a.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
