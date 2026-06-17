"use client";

import Image from "next/image";
import { BrainCircuit, Globe2, Bot, Wrench, Hammer, ArrowRight, Sparkles } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, StaggerGroup, motion, staggerChild } from "./motion";

const META: Record<string, { icon: typeof Bot; accent: string; image?: string }> = {
  ai: { icon: BrainCircuit, accent: "var(--ai)" },
  web: { icon: Globe2, accent: "var(--web)" },
  robot: { icon: Bot, accent: "var(--robot)", image: "/media/robot-finished-top.webp" },
};

export default function Tracks() {
  const { t } = useT();
  return (
    <section id="tracks" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.tracks.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.tracks.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.tracks.subtitle}</p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.tracks.items.map((track) => {
            const meta = META[track.id];
            const Icon = meta.icon;
            return (
              <motion.article
                key={track.id}
                variants={staggerChild}
                className="card edge-top group flex flex-col overflow-hidden"
                style={{ "--accent": meta.accent }}
              >
                {/* header / media */}
                <div className="relative h-40 overflow-hidden border-b border-line">
                  {meta.image ? (
                    <Image
                      src={meta.image}
                      alt={track.name}
                      fill
                      sizes="(max-width:1024px) 100vw, 33vw"
                      className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 dotgrid opacity-60" />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(160deg, color-mix(in oklab, var(--accent) 28%, transparent), transparent 60%)` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <span
                    className="absolute bottom-4 grid h-14 w-14 place-items-center rounded-2xl border border-line-bright ltr:left-5 rtl:right-5"
                    style={{ background: "color-mix(in oklab, var(--accent) 16%, var(--surface))", boxShadow: "0 0 30px -8px var(--accent)" }}
                  >
                    <Icon className="h-7 w-7" style={{ color: "var(--accent)" }} />
                  </span>
                  <span className="mono-label absolute bottom-5 rounded-full border border-line-bright bg-bg/60 px-3 py-1 ltr:right-5 rtl:left-5">
                    {t.tracks.weeksLabel}
                  </span>
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-extrabold">{track.name}</h3>
                  <p className="mt-1.5 text-sm font-semibold" style={{ color: meta.accent }}>
                    {track.tagline}
                  </p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{track.desc}</p>

                  {/* builds */}
                  <div className="mt-6">
                    <div className="mono-label mb-3 flex items-center gap-2">
                      <Hammer className="h-3.5 w-3.5" />
                      {t.tracks.builptLabel}
                    </div>
                    <ul className="grid gap-2">
                      {track.builds.map((b) => (
                        <li key={b} className="flex items-center gap-2.5 text-sm text-fg/90">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.accent }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* tools */}
                  <div className="mt-6">
                    <div className="mono-label mb-3 flex items-center gap-2">
                      <Wrench className="h-3.5 w-3.5" />
                      {t.tracks.toolsLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {track.tools.map((tool) => (
                        <span key={tool} className="font-mono-keep rounded-md border border-line bg-bg-2/60 px-2.5 py-1 text-xs text-muted">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* outcome */}
                  <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-bg-2/40 p-4">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: meta.accent }} />
                    <p className="text-sm leading-relaxed text-fg/90">{track.outcome}</p>
                  </div>

                  <p className="mt-5 text-xs italic text-muted-2">{track.forKids}</p>

                  <a
                    href="#curriculum"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-fg transition-colors group-hover:text-[color:var(--accent)]"
                  >
                    {t.tracks.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
