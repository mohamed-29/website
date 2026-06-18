"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Radio } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal } from "./motion";

type Cat = "robotics" | "coding" | "electronics";
type Item = { key: string; src: string; poster?: string; type: "img" | "video"; cat: Cat };

const GALLERY: Item[] = [
  { key: "robot-demo", src: "/media/robot-demo.mp4", poster: "/media/robot-demo-poster.jpg", type: "video", cat: "robotics" },
  { key: "robot-mission", src: "/media/robot-mission.webp", type: "img", cat: "robotics" },
  { key: "code-class", src: "/media/code-class.webp", type: "img", cat: "coding" },
  { key: "hw-breadboard", src: "/media/hw-breadboard.webp", type: "img", cat: "electronics" },
  { key: "code-app", src: "/media/code-app-2.webp", type: "img", cat: "coding" },
  { key: "robot-drive", src: "/media/robot-drive.mp4", poster: "/media/robot-drive-poster.jpg", type: "video", cat: "robotics" },
  { key: "hw-led", src: "/media/hw-led.webp", type: "img", cat: "electronics" },
  { key: "robot-build-team", src: "/media/robot-build-team.webp", type: "img", cat: "robotics" },
  { key: "code-app2", src: "/media/code-app-3.webp", type: "img", cat: "coding" },
  { key: "robot-electronics", src: "/media/robot-electronics.webp", type: "img", cat: "electronics" },
  { key: "hw-sim", src: "/media/hw-sim.webp", type: "img", cat: "electronics" },
  { key: "code-ide", src: "/media/code-ide.webp", type: "img", cat: "coding" },
  { key: "robot-finished-top", src: "/media/robot-finished-top.webp", type: "img", cat: "robotics" },
  { key: "robot-build-chassis", src: "/media/robot-build-chassis.webp", type: "img", cat: "electronics" },
];

const CAT_ACCENT: Record<Cat, string> = {
  robotics: "var(--robot)",
  coding: "var(--ai)",
  electronics: "var(--web)",
};

const FILTERS: ("all" | Cat)[] = ["all", "robotics", "coding", "electronics"];

export default function Projects() {
  const { t } = useT();
  const cap = t.projects.captions as Record<string, string>;
  const [active, setActive] = useState<"all" | Cat>("all");
  const items = active === "all" ? GALLERY : GALLERY.filter((g) => g.cat === active);

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.projects.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.projects.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.projects.subtitle}</p>
        </Reveal>

        {/* tags */}
        <Reveal delay={0.05} className="mt-6 flex flex-wrap gap-2">
          {t.projects.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted">
              <Cpu className="h-3 w-3 text-robot" />
              {tag}
            </span>
          ))}
        </Reveal>

        {/* filters */}
        <div className="mt-8 inline-flex flex-wrap gap-2 rounded-2xl border border-line bg-surface/50 p-1.5">
          {FILTERS.map((f) => {
            const on = f === active;
            const accent = f === "all" ? "var(--indigo-bright)" : CAT_ACCENT[f];
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${on ? "text-bg" : "text-muted hover:text-fg"}`}
              >
                {on && (
                  <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-xl" style={{ background: accent }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{t.projects.filters[f]}</span>
              </button>
            );
          })}
        </div>

        {/* mosaic */}
        <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.figure
                key={item.key}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                whileHover={{ y: -4 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface"
                style={{ ["--accent" as string]: CAT_ACCENT[item.cat] }}
              >
                {item.type === "img" ? (
                  <Image
                    src={item.src}
                    alt={cap[item.key] ?? ""}
                    fill
                    sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="none" poster={item.poster}>
                      <source src={item.src} type="video/mp4" />
                    </video>
                    <span className="absolute top-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[0.58rem] font-bold uppercase tracking-wider text-white ltr:right-2.5 rtl:left-2.5">
                      <Radio className="h-3 w-3 text-robot" /> live
                    </span>
                  </>
                )}

                {/* category badge */}
                <span
                  className="absolute top-2.5 rounded-full border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider ltr:left-2.5 rtl:right-2.5"
                  style={{ color: CAT_ACCENT[item.cat], borderColor: "color-mix(in oklab, var(--accent) 50%, transparent)", background: "rgba(7,10,20,0.6)" }}
                >
                  {t.projects.filters[item.cat]}
                </span>

                {/* caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium leading-snug text-white/95">
                  {cap[item.key]}
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
