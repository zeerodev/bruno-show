"use client";

import Link from "next/link";
import { useState } from "react";
import { useMockUser, setUser, ROLE_LABEL } from "@/lib/mock-auth";

export default function UserMenu() {
  const user = useMockUser();
  const [open, setOpen] = useState(false);

  if (user === undefined) {
    return <span className="size-9 rounded-full border border-line bg-panel" />;
  }

  if (user === null) {
    return (
      <Link href="/entrar" className="btn-ghost !px-4 !py-2 !text-[0.7rem]">
        Entrar
      </Link>
    );
  }

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu do usuário"
        className={`grid size-9 place-items-center rounded-full border-2 text-xs font-extrabold transition-colors ${
          user.role === "premium" || user.role === "admin"
            ? "border-ember bg-gradient-to-br from-panel to-coal text-spark"
            : "border-line bg-panel text-cream"
        }`}
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-56 rounded-lg border-2 border-line bg-coal p-2 shadow-[4px_6px_0_rgba(0,0,0,0.5)]">
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-sm font-extrabold text-cream">
              {user.name}
            </p>
            <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-widest text-ember">
              {ROLE_LABEL[user.role]}
            </p>
          </div>
          <div className="flex flex-col py-1 text-sm font-semibold text-muted">
            {user.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 transition-colors hover:bg-panel hover:text-spark"
              >
                ⚙ Painel admin
              </Link>
            )}
            {user.role === "free" && (
              <Link
                href="/assinar"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 transition-colors hover:bg-panel hover:text-spark"
              >
                ✦ Virar premium
              </Link>
            )}
            <button
              onClick={() => {
                setUser(null);
                setOpen(false);
              }}
              className="rounded-md px-3 py-2 text-left transition-colors hover:bg-panel hover:text-blaze"
            >
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
