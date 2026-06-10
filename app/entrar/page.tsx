"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Sparkles from "@/components/Sparkles";
import { setUser, type Role } from "@/lib/mock-auth";

const QUICK: { role: Role; name: string; title: string; desc: string }[] = [
  {
    role: "free",
    name: "Visitante Free",
    title: "Conta gratuita",
    desc: "Vê o catálogo aberto; episódios premium ficam atrás do paywall.",
  },
  {
    role: "premium",
    name: "Assinante Premium",
    title: "Assinante",
    desc: "Acessa tudo, inclusive os episódios sem cortes.",
  },
  {
    role: "admin",
    name: "Marcos Admin",
    title: "Admin",
    desc: "Acessa o painel interno em /admin, além de todo o catálogo.",
  },
];

export default function EntrarPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function login(role: Role, name: string) {
    setUser({ name, role });
    router.push(role === "admin" ? "/admin" : "/");
  }

  function submitForm(e: React.FormEvent) {
    e.preventDefault();
    const name = email.split("@")[0] || "Você";
    login("premium", name.charAt(0).toUpperCase() + name.slice(1));
  }

  return (
    <div className="hero-atmo relative overflow-hidden">
      <div aria-hidden className="circuit absolute inset-0" />
      <Sparkles />
      <div className="relative mx-auto max-w-5xl px-4 py-16 pb-24 sm:px-8">
        <p className="kicker reveal d1 text-spark">Acesso</p>
        <h1 className="display reveal d2 mt-2 text-4xl sm:text-5xl">
          <span className="sticker-text">Entrar no</span>{" "}
          <span className="sticker-text-fire">show</span>
        </h1>
        <p className="reveal d3 mt-4 max-w-md text-sm leading-relaxed text-muted">
          Login mockado para demonstração: escolha um perfil abaixo (sem senha)
          ou use o formulário — qualquer e-mail entra como assinante.
        </p>

        <div className="reveal d4 mt-10 grid gap-4 sm:grid-cols-3">
          {QUICK.map((q) => (
            <button
              key={q.role}
              onClick={() => login(q.role, q.name)}
              className="ep-card p-6 text-left"
            >
              <p className="display text-lg text-ember">{q.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {q.desc}
              </p>
              <span className="btn-primary mt-5 !px-4 !py-2 !text-[0.65rem]">
                Entrar como {q.title}
              </span>
            </button>
          ))}
        </div>

        <form
          onSubmit={submitForm}
          className="reveal d5 mt-12 max-w-md rounded-lg border-2 border-line bg-coal/80 p-6 backdrop-blur-sm"
        >
          <p className="kicker text-muted">Ou com e-mail (mock)</p>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="mt-4 w-full rounded-md border border-line bg-panel px-4 py-3 text-sm text-cream placeholder:text-muted/50 focus:border-ember focus:outline-none"
          />
          <input
            type="password"
            placeholder="senha (qualquer uma serve)"
            className="mt-3 w-full rounded-md border border-line bg-panel px-4 py-3 text-sm text-cream placeholder:text-muted/50 focus:border-ember focus:outline-none"
          />
          <button type="submit" className="btn-primary mt-5 w-full justify-center">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
