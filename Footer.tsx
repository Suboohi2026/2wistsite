import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/loyalty", label: "Loyalty" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/visit", label: "Visit Us" },
];

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-ink/5">
      <div className="mx-auto max-w-editorial px-6 md:px-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="display text-3xl">{site.name}</p>
            <p className="mt-2 eyebrow">{site.descriptor}</p>
            <p className="mt-5 font-accent text-2xl text-ink/60">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 content-start">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} className="link-draw w-fit text-sm text-ink/60 hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-3 text-sm text-ink/60">
            <p>{site.address}</p>
            <p>
              {site.hours.days} · {site.hours.time}
            </p>
            <div className="flex gap-5 pt-2">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">
                Instagram
              </a>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">
                WhatsApp
              </a>
              <a href={`mailto:${site.email}`} className="link-draw hover:text-ink">
                Email
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-ink/5 pt-8 text-xs text-ink/40">
          <p>
            © {new Date().getFullYear()} {site.name} — {site.descriptor}. {site.city}.
          </p>
          <p className="font-accent text-lg text-ink/40">crafted with intention</p>
        </div>
      </div>
    </footer>
  );
}
