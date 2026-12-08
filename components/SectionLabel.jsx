export default function SectionLabel({ children, light = false, center = false }) {
  return (
    <p className={`mb-4 flex items-center gap-2 text-xs ${light ? "text-white/80" : "text-ink/70"} ${center ? "justify-center" : ""}`}>
      <span className={`h-px w-4 ${light ? "bg-white/70" : "bg-ink/60"}`} />
      {children}
    </p>
  );
}
