export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
      <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-sky-400" />
      {children}
    </div>
  );
}
