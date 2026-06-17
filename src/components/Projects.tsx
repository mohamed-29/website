"use client";

import Image from "next/image";
import { Radio, Cpu } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Container, Kicker, Reveal, motion } from "./motion";

export default function Projects() {
  const { t } = useT();
  const cap = t.projects.captions;

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Kicker>{t.projects.kicker}</Kicker>
          <h2 className="font-display mt-5 text-3xl leading-tight sm:text-[2.7rem]">{t.projects.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.projects.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          {/* featured phone with demo video */}
          <Reveal className="flex flex-col items-center">
            <div className="relative mx-auto w-full max-w-[290px]">
              <span className="orb absolute -inset-6 -z-10" style={{ background: "var(--robot)", opacity: 0.25 }} />
              <div className="relative overflow-hidden rounded-[2.4rem] border-[6px] border-[#11182b] bg-black shadow-[0_30px_80px_-30px_rgba(251,191,36,0.45)] ring-1 ring-line-bright">
                <div className="absolute left-1/2 top-2.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#11182b]" />
                <video
                  className="aspect-[9/16] w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/media/robot-demo-poster.jpg"
                >
                  <source src="/media/robot-demo.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-robot opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-robot" />
                </span>
                {cap["robot-demo"]}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {t.projects.tags.map((tag) => (
                <span key={tag} className="font-mono-keep inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted">
                  <Cpu className="h-3 w-3 text-robot" />
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          {/* gallery */}
          <Reveal delay={0.12} className="grid grid-cols-2 gap-4 sm:grid-cols-2">
            <GalleryImage src="/media/robot-build-team.webp" caption={cap["robot-build-team"]} className="row-span-2 aspect-[3/4]" priority />
            <GalleryVideo src="/media/robot-drive.mp4" poster="/media/robot-drive-poster.jpg" caption={cap["robot-drive"]} className="aspect-square" />
            <GalleryImage src="/media/robot-electronics.webp" caption={cap["robot-electronics"]} className="aspect-square" />
            <GalleryImage src="/media/robot-finished-rear.webp" caption={cap["robot-finished-top"]} className="aspect-[16/10]" />
            <GalleryImage src="/media/robot-build-chassis.webp" caption={cap["robot-build-chassis"]} className="aspect-[16/10]" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Shell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

function Caption({ text }: { text: string }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium text-white/90">{text}</span>
    </>
  );
}

function GalleryImage({ src, caption, className, priority }: { src: string; caption: string; className?: string; priority?: boolean }) {
  return (
    <Shell className={className}>
      <Image
        src={src}
        alt={caption}
        fill
        sizes="(max-width:640px) 50vw, 30vw"
        priority={priority}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <Caption text={caption} />
    </Shell>
  );
}

function GalleryVideo({ src, poster, caption, className }: { src: string; poster: string; caption: string; className?: string }) {
  return (
    <Shell className={className}>
      <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="none" poster={poster}>
        <source src={src} type="video/mp4" />
      </video>
      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-white">
        <Radio className="h-3 w-3 text-robot" /> live
      </span>
      <Caption text={caption} />
    </Shell>
  );
}
