import Link from "next/link";
import LogoAnimated from "@/components/LogoAnimated";
import UserMenu from "@/components/UserMenu";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="group flex items-center">
          <LogoAnimated className="h-10" />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-muted md:flex">
          <Link href="/" className="transition-colors hover:text-cream">
            Início
          </Link>
          <Link href="/episodios" className="transition-colors hover:text-cream">
            Episódios
          </Link>
          <Link
            href="/ao-vivo"
            className="flex items-center gap-2 text-blaze transition-colors hover:text-ember"
          >
            <span className="live-dot" /> Ao vivo
          </Link>
          <Link href="/assinar" className="transition-colors hover:text-ember">
            Assinar
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/assinar"
            className="btn-primary hidden !px-4 !py-2 !text-[0.7rem] sm:inline-flex"
          >
            Seja premium
          </Link>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
