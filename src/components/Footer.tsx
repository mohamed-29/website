"use client";

import { MessageCircle, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useT } from "@/lib/i18n";
import { EMAIL } from "@/lib/content";
import { waLink, emailLink } from "@/lib/utils";
import { Container } from "./motion";
import Logo from "./Logo";

export default function Footer() {
  const { t, lang } = useT();
  const links = [
    { href: "#tracks", label: t.nav.tracks },
    { href: "#curriculum", label: t.nav.curriculum },
    { href: "#projects", label: t.nav.projects },
    { href: "#instructor", label: t.nav.instructor },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <footer className="relative border-t border-line bg-bg-2/50 pt-16">
      <Container>
        <div className="grid gap-10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="mono-label">{t.footer.explore}</h4>
            <ul className="mt-4 grid gap-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mono-label">{t.footer.contact}</h4>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-fg">
                  <MessageCircle className="h-4 w-4 text-emerald" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={emailLink()} className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-fg">
                  <Mail className="h-4 w-4 text-indigo-bright" /> {EMAIL}
                </a>
              </li>
              <li>
                <a href="https://github.com/mohamed-29" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-fg">
                  <GithubIcon className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/mohamed-hassan-818aa21ba" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-fg">
                  <LinkedinIcon className="h-4 w-4 text-cyan" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-7 text-xs text-muted-2 sm:flex-row">
          <span>© {new Date().getFullYear()} {t.brand}. {t.footer.rights}</span>
          <span className="font-mono-keep">{t.footer.built}</span>
        </div>
      </Container>
    </footer>
  );
}
