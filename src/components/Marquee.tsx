"use client";

import { useT } from "@/lib/i18n";

export default function Marquee() {
  const { t } = useT();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="relative border-y border-line bg-bg-2/40 py-5">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track gap-8">
          {items.map((w, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-display text-lg font-bold text-muted">{w}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-bright/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
