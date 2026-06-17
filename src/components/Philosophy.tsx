"use client";

import { Hand, Bot, BadgeCheck } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

const icons = [Hand, Bot, BadgeCheck];

export default function Philosophy() {
  const { t } = useT();
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <Kicker>{t.philosophy.kicker}</Kicker>
            <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">
              <span className="text-gradient-soft">{t.philosophy.title}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{t.philosophy.body}</p>

            {/* the rule, framed like a tag */}
            <div
              className="ring-accent mt-8 inline-flex items-center gap-3 rounded-2xl bg-surface/70 px-5 py-4"
              style={{ "--accent": "var(--amber)" }}
            >
              <span className="font-mono-keep text-xs text-amber-bright">{"</>"}</span>
              <span className="text-sm font-semibold text-fg">{t.philosophy.title}</span>
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-4 self-center">
            {t.philosophy.points.map((p, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={p.t}
                  variants={staggerChild}
                  className="card edge-top flex gap-4 p-6"
                  style={{ "--accent": ["var(--ai)", "var(--web)", "var(--robot)"][i] }}
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line-bright"
                    style={{ background: "color-mix(in oklab, var(--accent) 14%, transparent)" }}
                  >
                    <Icon className="h-6 w-6" style={{ color: "var(--accent)" }} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{p.t}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{p.d}</p>
                  </div>
                </motion.div>
              );
            })}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
