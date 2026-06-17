"use client";

import { MessageCircle, Mail, Sparkles } from "lucide-react";
import { useT } from "@/lib/i18n";
import { waLink, emailLink } from "@/lib/utils";
import { Container, Reveal } from "./motion";

export default function CTA() {
  const { t, lang } = useT();
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line-bright p-10 text-center sm:p-16">
            {/* glowing backdrop */}
            <div className="absolute inset-0 -z-10 bg-surface" />
            <div
              className="absolute inset-0 -z-10 opacity-90"
              style={{ background: "radial-gradient(70% 120% at 50% 0%, rgba(99,102,241,0.30), transparent 60%), radial-gradient(60% 120% at 100% 100%, rgba(34,211,238,0.18), transparent 60%), radial-gradient(50% 100% at 0% 100%, rgba(245,158,11,0.16), transparent 60%)" }}
            />
            <div className="absolute inset-0 -z-10 blueprint opacity-[0.35]" />

            <span className="mono-label inline-flex items-center gap-2 rounded-full border border-line-bright bg-bg/40 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-bright" />
              {t.cta.urgency}
            </span>

            <h2 className="font-display mx-auto mt-6 max-w-3xl text-4xl leading-[1.08] sm:text-6xl">
              <span className="text-gradient-soft">{t.cta.title}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{t.cta.subtitle}</p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-fg px-7 py-4 text-base font-bold text-bg transition-transform hover:scale-[1.03] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                {t.cta.primary}
              </a>
              <a
                href={emailLink()}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-line-bright bg-bg/30 px-7 py-4 text-base font-semibold text-fg transition-colors hover:bg-surface-2 sm:w-auto"
              >
                <Mail className="h-5 w-5" />
                {t.cta.secondary}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
