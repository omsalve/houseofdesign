/**
 * Placeholder for the studio's logo: an "H" inside a woven lattice ring
 * (their real mark, redrawn until vector files arrive).
 */
export function Monogram({ className, title = "House of Design" }: { className?: string; title?: string }) {
  const strands = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2;
    const da = (Math.PI * 2) / 30 / 1.1;
    const p = (r: number, t: number) => `${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`;
    return [`M${p(39, a)} Q${p(44.5, a + da / 2 + 0.06)} ${p(48, a + da)}`, `M${p(48, a)} Q${p(44.5, a + da / 2 - 0.06)} ${p(39, a + da)}`];
  }).flat();

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" data-ring>
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="49" />
        {strands.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <text
        x="50"
        y="51"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        style={{ fontFamily: "var(--font-serif)", fontSize: 38, fontWeight: 400 }}
      >
        H
      </text>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={`label tracking-[0.32em] ${className ?? ""}`}>House of Design</span>;
}
