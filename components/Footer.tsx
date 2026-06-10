import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line/60 bg-coal">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Bruno Aiub Show"
              className="w-48 -rotate-2 rounded-lg border-2 border-line shadow-[4px_5px_0_rgba(0,0,0,0.4)]"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Conversas longas, sem pressa e sem pauta combinada. Episódios
              novos toda quinta — os sem cortes, só para assinantes.
            </p>
          </div>

          <div className="flex gap-16 text-sm">
            <div className="flex flex-col gap-3">
              <p className="kicker text-ember">Navegar</p>
              <Link href="/" className="text-muted transition-colors hover:text-cream">Início</Link>
              <Link href="/episodios" className="text-muted transition-colors hover:text-cream">Episódios</Link>
              <Link href="/assinar" className="text-muted transition-colors hover:text-cream">Assinar</Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className="kicker text-ember">Legal</p>
              <span className="cursor-default text-muted">Termos de uso</span>
              <span className="cursor-default text-muted">Privacidade</span>
              <span className="cursor-default text-muted">Contato</span>
            </div>
          </div>
        </div>

        <p className="mt-12 text-xs text-muted/60">
          © 2026 Bruno Aiub Show. Front mockado — dados fictícios para
          demonstração.
        </p>
      </div>

      <span
        aria-hidden
        className="display stroke-text pointer-events-none absolute -bottom-10 right-0 select-none text-[9rem] leading-none sm:text-[13rem]"
      >
        Show
      </span>
    </footer>
  );
}
