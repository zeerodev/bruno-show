import type { ReactNode } from "react";
import Link from "next/link";

export default function Row({
  kicker,
  title,
  href,
  children,
}: {
  kicker: string;
  title: string;
  href?: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="kicker text-ember">{kicker}</p>
          <h2 className="display mt-1.5 text-2xl sm:text-3xl">{title}</h2>
        </div>
        {href && (
          <Link
            href={href}
            className="hidden text-xs font-bold uppercase tracking-widest text-muted transition-colors hover:text-ember sm:block"
          >
            Ver todos →
          </Link>
        )}
      </div>
      <div className="row-scroll">{children}</div>
    </section>
  );
}
