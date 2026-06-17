"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal } from "./motion";

export default function FAQ() {
  const { t } = useT();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Kicker>{t.faq.kicker}</Kicker>
            <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.faq.title}</h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-3">
              {t.faq.items.map((item, i) => {
                const on = open === i;
                return (
                  <div key={i} className="card overflow-hidden" style={{ "--accent": "var(--indigo-bright)" }}>
                    <button
                      onClick={() => setOpen(on ? null : i)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-start"
                    >
                      <span className="font-display text-[1.05rem] font-bold">{item.q}</span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line-bright transition-all duration-300 ${
                          on ? "rotate-45 bg-indigo-bright text-bg" : "text-muted"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                        >
                          <p className="px-5 pb-5 text-[0.97rem] leading-relaxed text-muted">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
