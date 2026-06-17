"use client";

import { useT } from "@/lib/i18n";

export default function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useT();
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={t.brand}>
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line-bright bg-surface">
        <span
          className="absolute inset-0 rounded-xl opacity-60 blur-md transition-opacity group-hover:opacity-100"
          style={{ background: "linear-gradient(120deg,var(--indigo),var(--cyan),var(--amber))" }}
        />
        <svg viewBox="0 0 64 64" className="relative h-6 w-6">
          <path d="M22 24 L14 32 L22 40 M42 24 L50 32 L42 40" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="30" y="22" width="4" height="20" rx="2" fill="var(--amber-bright)" transform="rotate(18 32 32)" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-extrabold tracking-tight text-fg">{t.brand}</span>
          <span className="mt-1 text-[0.66rem] text-muted-2">{t.brandSub}</span>
        </span>
      )}
    </a>
  );
}
