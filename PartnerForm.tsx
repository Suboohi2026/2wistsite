"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Section } from "@/components/ui";
import { site } from "@/content/site";

const audiences = ["Influencers", "Brands", "Corporate Orders", "Events", "Media"] as const;

export default function PartnerForm() {
  const [type, setType] = useState<(typeof audiences)[number]>("Influencers");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", message: "" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Partnership inquiry — ${type}\n\nName: ${form.name}\nContact: ${form.contact}\n\n${form.message}`
    );
    // Opens WhatsApp with the inquiry pre-filled — no backend required.
    window.open(`https://wa.me/${site.phone.replace(/\D/g, "")}?text=${text}`, "_blank");
    setSent(true);
  };

  const field =
    "w-full bg-transparent border-b border-ink/20 py-3.5 font-light text-lg placeholder:text-ink/30 focus:border-ink transition-colors outline-none";

  return (
    <Section className="!pt-0">
      <div className="grid gap-16 md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Who it's for */}
        <Reveal className="md:col-span-5">
          <p className="eyebrow">Who we work with</p>
          <ul className="mt-8 space-y-1">
            {audiences.map((a) => (
              <li key={a}>
                <button
                  onClick={() => setType(a)}
                  aria-pressed={type === a}
                  className={`display text-3xl md:text-4xl py-2 transition-all duration-300 ${
                    type === a ? "text-ink translate-x-2" : "text-ink/25 hover:text-ink/60"
                  }`}
                >
                  {a}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-sm font-light leading-relaxed text-ink/60">
            From a single gifted collaboration to a hundred Cake in a Cans for your
            office — tell us what you&apos;re imagining and we&apos;ll shape it together.
          </p>
        </Reveal>

        {/* Inquiry form */}
        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[2px] bg-beige-soft p-12 text-center"
              >
                <p className="font-accent text-4xl text-ink/70">thank you</p>
                <p className="mt-4 font-light text-ink/60 leading-relaxed">
                  Your inquiry opened in WhatsApp — press send there and we&apos;ll reply
                  within a day. Prefer email? Write to{" "}
                  <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                  .
                </p>
                <button onClick={() => setSent(false)} className="btn btn-solid mt-8">
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={submit}
                className="space-y-8"
              >
                <Reveal>
                  <label className="eyebrow block mb-2" htmlFor="p-name">
                    Your name {type !== "Influencers" && "/ organization"}
                  </label>
                  <input
                    id="p-name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    className={field}
                    placeholder="Layla Al-Said"
                    autoComplete="name"
                  />
                </Reveal>
                <Reveal delay={0.05}>
                  <label className="eyebrow block mb-2" htmlFor="p-contact">
                    Email or phone
                  </label>
                  <input
                    id="p-contact"
                    required
                    value={form.contact}
                    onChange={update("contact")}
                    className={field}
                    placeholder="layla@example.com"
                    autoComplete="email"
                  />
                </Reveal>
                <Reveal delay={0.1}>
                  <label className="eyebrow block mb-2" htmlFor="p-message">
                    Tell us about the collaboration
                  </label>
                  <textarea
                    id="p-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    className={`${field} resize-none`}
                    placeholder={`A ${type.toLowerCase()} idea we'd love to explore with TW2IST…`}
                  />
                </Reveal>
                <Reveal delay={0.15} className="flex flex-wrap items-center gap-6 pt-2">
                  <button type="submit" className="btn btn-solid">
                    Send inquiry
                  </button>
                  <span className="text-sm font-light text-ink/45">
                    Opens in WhatsApp · or email {site.email}
                  </span>
                </Reveal>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
