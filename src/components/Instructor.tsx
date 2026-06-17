"use client";

import { BadgeCheck, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useT } from "@/lib/i18n";
import { GITHUB, LINKEDIN } from "@/lib/content";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

export default function Instructor() {
  const { t } = useT();
  const ins = t.instructor;
  return (
    <section id="instructor" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* identity card */}
          <Reveal>
            <div className="card edge-top relative overflow-hidden p-8" style={{ "--accent": "var(--ai)" }}>
              <div className="absolute inset-0 dotgrid opacity-30" />
              <div className="relative">
                <div className="flex items-center gap-5">
                  <div
                    className="font-display grid h-20 w-20 shrink-0 place-items-center rounded-3xl text-2xl font-extrabold text-bg"
                    style={{ background: "linear-gradient(135deg,var(--indigo-bright),var(--cyan),var(--amber-bright))", boxShadow: "0 0 40px -10px var(--cyan)" }}
                  >
                    MH
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold">{ins.name}</h3>
                    <p className="mt-1 text-sm text-muted">{ins.role}</p>
                  </div>
                </div>

                <div className="my-7 divider-line" />

                <StaggerGroup className="grid grid-cols-3 gap-3">
                  {ins.highlights.map((h) => (
                    <motion.div key={h.l} variants={staggerChild} className="rounded-xl border border-line bg-bg-2/50 p-4 text-center">
                      <div className="font-display text-xl font-extrabold text-gradient">{h.v}</div>
                      <div className="mt-1.5 text-[0.72rem] leading-tight text-muted">{h.l}</div>
                    </motion.div>
                  ))}
                </StaggerGroup>

                <div className="mt-6 flex gap-3">
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line-bright px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-fg">
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line-bright px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-fg">
                    <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* bio + creds */}
          <Reveal delay={0.12} className="self-center">
            <Kicker>{ins.kicker}</Kicker>
            <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.5rem]">{ins.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{ins.bio}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ins.creds.map((c) => (
                <li key={c} className="flex items-start gap-3 rounded-xl border border-line bg-surface/40 p-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                  <span className="text-sm leading-relaxed text-fg/90">{c}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-muted-2">
              <Cpu className="h-3.5 w-3.5" />
              <span className="font-mono-keep">iVend · Mobica Group · Egyptian Space Agency</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
