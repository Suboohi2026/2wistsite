"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menu, site, type MenuCategory } from "@/content/site";

export default function MenuExplorer() {
  const [active, setActive] = useState<MenuCategory>(menu[0]);

  // Deep links like /menu#cake open that category
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    const found = menu.find((c) => c.id === id);
    if (found) setActive(found);
  }, []);

  return (
    <div className="mx-auto max-w-editorial px-6 md:px-10 pb-28 md:pb-40">
      {/* Category rail */}
      <nav
        aria-label="Menu categories"
        className="flex gap-2 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap md:justify-center"
      >
        {menu.map((c) => {
          const on = c.id === active.id;
          return (
            <button
              key={c.id}
              onClick={() => setActive(c)}
              aria-pressed={on}
              className={`shrink-0 rounded-full px-6 py-2.5 text-[13px] uppercase tracking-widest2 transition-colors duration-300 ${
                on ? "bg-ink text-cream" : "bg-beige-soft text-ink/60 hover:text-ink"
              }`}
            >
              {c.title}
            </button>
          );
        })}
      </nav>

      {/* Active category — immersive image + item list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          id={active.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24 items-start"
        >
          <div className="img-zoom rounded-[2px] md:sticky md:top-28">
            <img
              src={active.image}
              alt={active.title}
              className="w-full aspect-[4/5] object-cover"
            />
          </div>

          <div className="md:pt-6">
            <h2 className="display text-4xl md:text-5xl">{active.title}</h2>
            <p className="mt-3 font-accent text-2xl md:text-3xl text-ink/55">{active.mood}</p>

            <ul className="mt-12">
              {active.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-ink/10 py-5 transition-colors hover:border-ink/40"
                >
                  <span className="text-xl md:text-2xl font-light tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                    {item.name}
                  </span>
                  <span className="flex-1 border-b border-dotted border-ink/20 translate-y-[-4px]" aria-hidden />
                  <span className="text-ink/55 tabular-nums">
                    {item.price.toFixed(1)} <span className="text-xs uppercase tracking-wider">{site.currency}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
