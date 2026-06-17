"use client";

import { useT } from "@/lib/i18n";
import { Container, StaggerGroup, motion, staggerChild } from "./motion";

export default function Stats() {
  const { t } = useT();
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.stats.map((s) => (
            <motion.div
              key={s.label}
              variants={staggerChild}
              className="card edge-top p-6 text-center sm:p-8"
            >
              <div className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm text-muted">{s.label}</div>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
