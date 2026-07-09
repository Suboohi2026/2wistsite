"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/loyalty", label: "Loyalty" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/visit", label: "Visit Us" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/"; // transparent only over the home hero

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || !overHero || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-cream/90 backdrop-blur-md border-b border-ink/5 text-ink"
          : "bg-transparent text-cream"
      }`}
    >
      <div className="mx-auto max-w-editorial px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-baseline gap-3" aria-label="TW2IST home">
          <span className="display text-2xl md:text-[26px] font-normal tracking-tight">
            {site.name}
          </span>
          <span className="hidden sm:inline eyebrow !text-current opacity-60">
            {site.descriptor}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`link-draw text-[13px] uppercase tracking-widest2 ${
                pathname === l.href ? "opacity-100" : "opacity-70 hover:opacity-100"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="lg:hidden flex flex-col justify-center items-end gap-[5px] w-10 h-10"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-px bg-current transition-all duration-300 ${
              open ? "w-6 translate-y-[3px] rotate-45" : "w-6"
            }`}
          />
          <span
            className={`block h-px bg-current transition-all duration-300 ${
              open ? "w-6 -translate-y-[3px] -rotate-45" : "w-4"
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-cream border-b border-ink/5"
          >
            <ul className="px-6 py-6 space-y-4">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block text-2xl font-light tracking-tight text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
