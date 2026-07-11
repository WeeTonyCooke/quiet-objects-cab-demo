export default function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-[11px] uppercase tracking-[0.28em] ${
        light ? "text-white/55" : "text-[var(--hero-accent)]/70"
      }`}
    >
      {children}
    </p>
  );
}
