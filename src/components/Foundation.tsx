"use client";

import { ArrowDown } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

export default function Foundation() {
  const { t } = useT();
  return (
    <section className="relative py-20 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker className="justify-center">{t.foundation.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.6rem]">{t.foundation.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.foundation.subtitle}</p>
        </Reveal>

        <StaggerGroup className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute inset-x-12 top-[3.25rem] hidden h-px bg-gradient-to-r from-ai via-web to-robot opacity-40 md:block" />
          {t.foundation.weeks.map((w, i) => (
            <motion.div key={w.w} variants={staggerChild} className="card edge-top relative p-7" style={{ "--accent": ["var(--ai)", "var(--web)", "var(--robot)"][i] }}>
              <div className="flex items-center gap-3">
                <span
                  className="font-display grid h-12 w-12 place-items-center rounded-full border border-line-bright text-lg font-extrabold"
                  style={{ color: "var(--accent)", background: "color-mix(in oklab, var(--accent) 12%, var(--surface))" }}
                >
                  {w.w}
                </span>
                <span className="mono-label">{t.curriculum.weekLabel}</span>
              </div>
              <h3 className="font-display mt-5 text-xl font-bold">{w.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{w.d}</p>
            </motion.div>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10 flex flex-col items-center gap-3" delay={0.1}>
          <p className="text-center text-muted">{t.foundation.note}</p>
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-bright">
            <ArrowDown className="h-4 w-4 animate-float" />
            {t.foundation.choose}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
