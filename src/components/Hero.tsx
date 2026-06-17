"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowDown, Check, Sparkles } from "lucide-react";
import { useT } from "@/lib/i18n";
import { waLink } from "@/lib/utils";
import { Container, motion } from "./motion";

type Seg = [string, keyof typeof palette];
const palette = {
  c: "text-muted-2",       // comment
  k: "text-violet",        // keyword
  s: "text-emerald",       // string
  f: "text-cyan",          // function / call
  n: "text-amber-bright",  // number
  v: "text-fg/90",         // default
  m: "text-muted",         // muted symbol
} as const;

const snippets: { tab: string; lines: Seg[][] }[] = [
  {
    tab: "ai.py",
    lines: [
      [["# teach the machine to see", "c"]],
      [["from ", "k"], ["vision ", "v"], ["import ", "k"], ["Classifier", "f"]],
      [["", "v"]],
      [["model ", "v"], ["= ", "m"], ["Classifier", "f"], ["()", "m"]],
      [["model.", "v"], ["learn", "f"], ["(", "m"], ['"cats"', "s"], [", ", "m"], ['"dogs"', "s"], [")", "m"]],
      [["", "v"]],
      [["guess ", "v"], ["= ", "m"], ["model.", "v"], ["predict", "f"], ["(photo)", "m"]],
      [["print", "f"], ["(", "m"], ['"I see a"', "s"], [", guess)", "m"], ["   # a cat", "c"]],
    ],
  },
  {
    tab: "app.py",
    lines: [
      [["# build your own web API", "c"]],
      [["from ", "k"], ["flask ", "v"], ["import ", "k"], ["Flask", "f"], [", ", "m"], ["jsonify", "f"]],
      [["", "v"]],
      [["app ", "v"], ["= ", "m"], ["Flask", "f"], ["(__name__)", "m"]],
      [["", "v"]],
      [["@app.", "m"], ["route", "f"], ["(", "m"], ['"/hi"', "s"], [")", "m"]],
      [["def ", "k"], ["hi", "f"], ["():", "m"]],
      [["    return ", "k"], ["jsonify", "f"], ["(msg=", "m"], ['"built by me!"', "s"], [")", "m"]],
    ],
  },
  {
    tab: "robot.py",
    lines: [
      [["# drive a real robot", "c"]],
      [["from ", "k"], ["machine ", "v"], ["import ", "k"], ["Pin", "f"]],
      [["import ", "k"], ["time", "v"]],
      [["", "v"]],
      [["led ", "v"], ["= ", "m"], ["Pin", "f"], ["(", "m"], ["2", "n"], [", Pin.OUT)", "m"]],
      [["while ", "k"], ["distance", "f"], ["() ", "m"], ["> ", "m"], ["20", "n"], [":", "m"]],
      [["    forward", "f"], ["()", "m"]],
      [["    time.", "v"], ["sleep", "f"], ["(", "m"], ["0.1", "n"], [")", "m"]],
    ],
  },
];

const lineLen = (segs: Seg[]) => segs.reduce((a, s) => a + s[0].length, 0);

function VisibleLine({ segs, limit }: { segs: Seg[]; limit: number }) {
  let used = 0;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < segs.length; i++) {
    const [text, cls] = segs[i];
    if (used >= limit) break;
    const take = Math.min(text.length, limit - used);
    out.push(
      <span key={i} className={palette[cls]}>
        {text.slice(0, take)}
      </span>
    );
    used += take;
  }
  return <>{out}</>;
}

function CodeTerminal() {
  const { t } = useT();
  const [si, setSi] = useState(0);
  const [li, setLi] = useState(0);
  const [ci, setCi] = useState(0);

  useEffect(() => {
    const snip = snippets[si];
    let timer: ReturnType<typeof setTimeout>;
    if (li >= snip.lines.length) {
      timer = setTimeout(() => {
        setSi((s) => (s + 1) % snippets.length);
        setLi(0);
        setCi(0);
      }, 2100);
    } else if (ci < lineLen(snip.lines[li])) {
      timer = setTimeout(() => setCi((c) => c + 1), 22 + Math.random() * 30);
    } else {
      timer = setTimeout(() => {
        setLi((l) => l + 1);
        setCi(0);
      }, 170);
    }
    return () => clearTimeout(timer);
  }, [si, li, ci]);

  const snip = snippets[si];

  return (
    <div dir="ltr" className="card edge-top overflow-hidden" style={{ "--accent": "var(--indigo-bright)" }}>
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="font-mono-keep mx-auto text-xs text-muted-2">{t.hero.terminalTitle}</span>
      </div>
      {/* tabs */}
      <div className="flex items-center gap-1 border-b border-line bg-bg-2/50 px-3 py-1.5">
        {snippets.map((s, idx) => (
          <span
            key={s.tab}
            className={`font-mono-keep rounded-md px-2.5 py-1 text-[0.72rem] transition-colors ${
              idx === si ? "bg-surface text-fg" : "text-muted-2"
            }`}
          >
            {s.tab}
          </span>
        ))}
      </div>
      {/* code */}
      <div className="font-mono-keep min-h-[290px] bg-[#070a14]/70 px-4 py-4 text-[0.78rem] leading-6 sm:text-[0.84rem]">
        {snip.lines.map((segs, idx) => {
          const show = idx < li ? Infinity : idx === li ? ci : -1;
          return (
            <div key={idx} className="flex">
              <span className="w-7 select-none text-right text-muted-2/50">{idx + 1}</span>
              <span className="ml-4 whitespace-pre">
                {show >= 0 ? <VisibleLine segs={segs} limit={show} /> : null}
                {idx === li && <span className="blink ml-px inline-block w-[7px] -translate-y-[1px] border-l-2 border-cyan" />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useT();
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mono-label font-mono-keep mb-6 inline-flex items-center gap-2 rounded-full border border-line-bright bg-surface/60 px-3 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-bright" />
              {t.hero.kicker}
            </motion.div>

            <h1 className="font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="block"
              >
                {t.hero.titleA}
                <span className="text-gradient">{t.hero.titleHi}</span>
                {t.hero.titleB}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="block"
              >
                {t.hero.titleC}
                <span className="text-gradient">{t.hero.titleHi2}</span>
                {t.hero.titleD}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={waLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow group inline-flex items-center gap-2 rounded-xl bg-fg px-6 py-3.5 text-base font-bold text-bg transition-transform hover:scale-[1.03]"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </a>
              <a
                href="#tracks"
                className="inline-flex items-center gap-2 rounded-xl border border-line-bright px-6 py-3.5 text-base font-semibold text-fg transition-colors hover:bg-surface-2"
              >
                {t.hero.ctaSecondary}
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5"
            >
              {t.hero.chips.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-muted">
                  <Check className="h-4 w-4 text-emerald" />
                  {c}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative"
          >
            <div className="absolute -top-5 z-10 flex gap-2 ltr:-left-3 rtl:-right-3">
              <Badge label="AI" color="var(--ai)" delay="0s" />
            </div>
            <div className="absolute -bottom-5 z-10 ltr:-right-3 rtl:-left-3">
              <Badge label="Robotics" color="var(--robot)" delay="-2s" />
            </div>
            <div className="absolute top-1/3 z-10 ltr:-right-5 rtl:-left-5">
              <Badge label="Web" color="var(--web)" delay="-4s" />
            </div>
            <CodeTerminal />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Badge({ label, color, delay }: { label: string; color: string; delay: string }) {
  return (
    <span
      className="animate-float glass font-mono-keep rounded-full px-3 py-1.5 text-xs font-bold"
      style={{ color, boxShadow: `0 0 24px -6px ${color}`, animationDelay: delay }}
    >
      {label}
    </span>
  );
}
