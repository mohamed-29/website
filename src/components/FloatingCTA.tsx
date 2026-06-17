"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useT } from "@/lib/i18n";
import { waLink } from "@/lib/utils";

export default function FloatingCTA() {
  const { t, lang } = useT();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={waLink(lang)}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="btn-glow fixed bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-3.5 text-sm font-bold text-bg shadow-lg ltr:right-5 rtl:left-5"
          aria-label={t.nav.book}
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">{t.nav.book}</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
