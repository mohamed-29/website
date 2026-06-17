export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden noise">
      {/* base wash */}
      <div className="absolute inset-0 bg-bg" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% -5%, rgba(99,102,241,0.22), transparent 60%), radial-gradient(45% 40% at 100% 10%, rgba(34,211,238,0.12), transparent 55%), radial-gradient(50% 45% at 0% 25%, rgba(139,92,246,0.12), transparent 55%)",
        }}
      />
      {/* blueprint grid */}
      <div className="absolute inset-0 blueprint blueprint-fade opacity-[0.5]" />

      {/* drifting glow orbs */}
      <div
        className="orb animate-drift"
        style={{ top: "8%", left: "12%", width: 340, height: 340, background: "var(--indigo)" }}
      />
      <div
        className="orb animate-drift"
        style={{ top: "55%", right: "8%", width: 300, height: 300, background: "var(--cyan)", animationDelay: "-6s" }}
      />
      <div
        className="orb animate-drift"
        style={{ bottom: "2%", left: "40%", width: 260, height: 260, background: "var(--amber)", opacity: 0.28, animationDelay: "-11s" }}
      />

      {/* bottom fade into solid bg */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
