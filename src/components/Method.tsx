"use client";

import { Radio, Rocket, Bot, Globe2 } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

const icons = [Radio, Rocket, Bot, Globe2];
const accents = ["var(--ai)", "var(--robot)", "var(--web)", "var(--emerald)"];

export default function Method() {
  const { t } = useT();
  return (
    <section id="method" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.method.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.method.title}</h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.method.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.t}
                variants={staggerChild}
                className="card edge-top p-7"
                style={{ "--accent": accents[i] }}
              >
                <span
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-line-bright"
                  style={{ background: "color-mix(in oklab, var(--accent) 14%, var(--surface))", boxShadow: "0 0 28px -10px var(--accent)" }}
                >
                  <Icon className="h-7 w-7" style={{ color: "var(--accent)" }} />
                </span>
                <h3 className="font-display mt-6 text-lg font-bold">{item.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.d}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
