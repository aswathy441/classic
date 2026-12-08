export default function Logo({ light = false }) {
  const bar = light ? "#ffffff" : "#9E2B2B";
  const text = light ? "text-white" : "text-brand";
  return (
    <span className="flex items-center gap-2">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={2 + i * 5.4} y={i % 2 ? 4 : 2} width="3.2" height={i % 2 ? 26 : 30} rx="1" fill={bar} />
        ))}
      </svg>
      <span className="leading-none">
        <span className={`block text-xl font-semibold tracking-tight ${text}`}>Classic</span>
        <span className={`block text-[8px] tracking-[0.2em] ${light ? "text-white/70" : "text-ink/60"}`}>FURNISHING</span>
      </span>
    </span>
  );
}
