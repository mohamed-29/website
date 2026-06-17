"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { useT } from "@/lib/i18n";
import { waLink, cn } from "@/lib/utils";
import { Container } from "./motion";
import Logo from "./Logo";

export default function Nav() {
  const { t, lang, toggle } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tracks", label: t.nav.tracks },
    { href: "#method", label: t.nav.method },
    { href: "#curriculum", label: t.nav.curriculum },
    { href: "#projects", label: t.nav.projects },
    { href: "#instructor", label: t.nav.instructor },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500",
            scrolled ? "glass shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)]" : "border border-transparent"
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-bright px-2.5 py-2 text-xs font-semibold text-muted transition-colors hover:text-fg"
              aria-label="Switch language"
            >
              <Globe className="h-4 w-4" />
              {t.langShort}
            </button>

            <a
              href={waLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow hidden rounded-xl bg-fg px-4 py-2.5 text-sm font-bold text-bg transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              {t.nav.book}
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line-bright text-fg lg:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-2 overflow-hidden rounded-2xl glass p-3 lg:hidden"
            >
              <div className="grid gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={waLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-xl bg-fg px-4 py-3 text-center text-base font-bold text-bg"
                >
                  {t.nav.book}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
