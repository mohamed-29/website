"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, Globe2, Bot, Info } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal } from "./motion";

type TrackId = "ai" | "web" | "robot";

const tabsMeta: { id: TrackId; icon: typeof Bot; accent: string }[] = [
  { id: "ai", icon: BrainCircuit, accent: "var(--ai)" },
  { id: "web", icon: Globe2, accent: "var(--web)" },
  { id: "robot", icon: Bot, accent: "var(--robot)" },
];

export default function Curriculum() {
  const { t } = useT();
  const [active, setActive] = useState<TrackId>("ai");
  const accent = tabsMeta.find((x) => x.id === active)!.accent;
  const weeks = t.curriculum.weeks[active];

  return (
    <section id="curriculum" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.curriculum.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.curriculum.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.curriculum.subtitle}</p>
        </Reveal>

        {/* tabs */}
        <div className="mt-10 inline-flex flex-wrap gap-2 rounded-2xl border border-line bg-surface/50 p-1.5">
          {tabsMeta.map((tab) => {
            const Icon = tab.icon;
            const on = tab.id === active;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  on ? "text-bg" : "text-muted hover:text-fg"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="curr-pill"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: tab.accent }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{t.curriculum.tabs[tab.id]}</span>
              </button>
            );
          })}
        </div>

        {/* weeks grid */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid gap-3 md:grid-cols-2"
            >
              {weeks.map((wk) => (
                <div
                  key={wk.w}
                  className="card edge-top group flex gap-4 p-5"
                  style={{ "--accent": accent }}
                >
                  <div className="flex flex-col items-center">
                    <span
                      className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-bright text-base font-extrabold"
                      style={{ color: accent, background: "color-mix(in oklab, var(--accent) 12%, var(--surface))" }}
                    >
                      {wk.w}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="mono-label">{t.curriculum.weekLabel} {wk.w}</div>
                    <h3 className="font-display mt-1 text-[1.05rem] font-bold leading-snug">{wk.t}</h3>
                    <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed text-muted">
                      <span className="mt-px font-mono-keep text-[0.65rem] uppercase tracking-wider" style={{ color: accent }}>
                        {t.curriculum.projectLabel}
                      </span>
                      <span>{wk.p}</span>
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-bg-2/40 p-4 text-sm text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-bright" />
            <span>{t.curriculum.note}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
