export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#050507]/90">
      <div className="gdr-container flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 text-xl font-semibold tracking-[-0.05em]">GDR</div>
          <p className="max-w-sm text-sm leading-6 text-white/40">Estratégia, criatividade, tecnologia e execução para construir o próximo movimento.</p>
        </div>
        <div className="text-left text-xs uppercase tracking-[0.16em] text-white/30 md:text-right">
          <p>Build what&apos;s next.</p>
          <p className="mt-2 normal-case tracking-normal">© 2026 GDR. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
