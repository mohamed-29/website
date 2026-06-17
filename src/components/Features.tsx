"use client";

import { Wand2, Users, Award, BrainCog, Wallet, Languages } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

const icons = [Wand2, Users, Award, BrainCog, Wallet, Languages];

export default function Features() {
  const { t } = useT();
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.features.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.features.title}</h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.t}
                variants={staggerChild}
                className="group relative bg-surface p-8 transition-colors hover:bg-surface-2"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-line-bright bg-bg-2/60 text-indigo-bright transition-colors group-hover:text-cyan">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-lg font-bold">{item.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.d}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
