export default function MoonPhase({ p, name }: { p: number; name: string }) {
  const r = 56;
  const c = 60;
  const k = Math.cos(2 * Math.PI * p);
  const rx = Math.abs(k) * r;
  const waxing = p < 0.5;
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  const lit = `M ${c} ${c - r} A ${r} ${r} 0 0 ${outer} ${c} ${c + r} A ${rx} ${r} 0 0 ${inner} ${c} ${c - r} Z`;

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        width="220"
        height="220"
        viewBox="0 0 120 120"
        role="img"
        aria-label={`Bugünün ay evresi: ${name}`}
      >
        <circle cx={c} cy={c} r={r} fill="#0d1226" stroke="#2a3156" />
        <path d={lit} fill="#c9ced8" />
      </svg>
      <div className="text-[13px] uppercase tracking-[0.08em] text-muted">
        Ay evresi · {name}
      </div>
    </div>
  );
}
