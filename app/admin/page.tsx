"use client";

import Link from "next/link";
import { useState } from "react";
import { episodes, formatDate } from "@/lib/episodes";
import { useMockUser, setUser } from "@/lib/mock-auth";
import { LockIcon } from "@/components/EpisodeCard";

const STATS = [
  { label: "Assinantes ativos", value: "1.284" },
  { label: "MRR", value: "R$ 38.4k" },
  { label: "Episódios", value: String(episodes.length) },
  { label: "Pico da última live", value: "4.9k" },
];

const SUBSCRIBERS = [
  { name: "Paula Cardoso", email: "paula@exemplo.com", since: "mar/2026", status: "ativa" },
  { name: "Igor Matos", email: "igor@exemplo.com", since: "jan/2026", status: "ativa" },
  { name: "Renata Lopes", email: "renata@exemplo.com", since: "mai/2026", status: "inadimplente" },
  { name: "Felipe Souza", email: "felipe@exemplo.com", since: "fev/2026", status: "ativa" },
  { name: "Bia Andrade", email: "bia@exemplo.com", since: "abr/2026", status: "cancelada" },
];

function Gate() {
  return (
    <div className="hero-atmo grid min-h-[70vh] place-items-center px-4">
      <div className="max-w-md rounded-lg border-2 border-line bg-coal/90 p-8 text-center shadow-[5px_7px_0_rgba(0,0,0,0.45)]">
        <span className="mx-auto grid size-14 place-items-center rounded-full border-2 border-outline bg-gradient-to-br from-spark to-blaze text-outline">
          <LockIcon size={20} />
        </span>
        <p className="display sticker-text mt-4 text-2xl">Área restrita</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          O painel interno é só para a equipe. Entre com um perfil de admin
          para acessar.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => setUser({ name: "Marcos Admin", role: "admin" })}
            className="btn-primary justify-center"
          >
            Entrar como admin (mock)
          </button>
          <Link href="/entrar" className="btn-ghost justify-center !text-[0.7rem]">
            Outras opções de login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const user = useMockUser();
  const [drafts, setDrafts] = useState<Record<string, boolean>>({});

  if (user === undefined) return <div className="min-h-[70vh]" />;
  if (user === null || user.role !== "admin") return <Gate />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker text-ember">Interno · equipe</p>
          <h1 className="display sticker-text mt-2 text-4xl">Painel</h1>
        </div>
        <button
          onClick={() => alert("Mock — o cadastro real entra com o Supabase.")}
          className="btn-primary !px-5 !py-2.5 !text-[0.7rem]"
        >
          + Novo episódio
        </button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-lg border-2 border-line bg-panel p-5">
            <p className="display text-3xl text-spark">{s.value}</p>
            <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest text-muted">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <p className="kicker text-ember">Conteúdo</p>
        <h2 className="display mt-1.5 text-2xl">Episódios</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border-2 border-line">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-panel text-[0.65rem] uppercase tracking-widest text-muted">
              <tr>
                <th className="px-4 py-3">EP</th>
                <th className="px-4 py-3">Título</th>
                <th className="px-4 py-3">Acesso</th>
                <th className="px-4 py-3">Publicado em</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {episodes.map((ep) => {
                const isDraft = drafts[ep.slug] ?? false;
                return (
                  <tr key={ep.slug} className="border-t border-line/60 hover:bg-panel/50">
                    <td className="display px-4 py-3 text-ember">{ep.number}</td>
                    <td className="max-w-xs truncate px-4 py-3 font-semibold text-cream">
                      <Link href={`/episodio/${ep.slug}`} className="hover:text-spark">
                        {ep.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      {ep.isPremium ? (
                        <span className="badge-premium">
                          <LockIcon /> Premium
                        </span>
                      ) : (
                        <span className="badge-free">Free</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted">{formatDate(ep.publishedAt)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-[0.65rem] font-extrabold uppercase tracking-widest ${
                          isDraft ? "text-muted" : "text-[#7dff8a]"
                        }`}
                      >
                        {isDraft ? "rascunho" : "no ar"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() =>
                          setDrafts((d) => ({ ...d, [ep.slug]: !isDraft }))
                        }
                        className="chip !text-[0.6rem]"
                      >
                        {isDraft ? "publicar" : "despublicar"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <p className="kicker text-ember">Receita</p>
        <h2 className="display mt-1.5 text-2xl">Assinantes recentes</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border-2 border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-panel text-[0.65rem] uppercase tracking-widest text-muted">
              <tr>
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">E-mail</th>
                <th className="px-4 py-3">Assinante desde</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {SUBSCRIBERS.map((s) => (
                <tr key={s.email} className="border-t border-line/60 hover:bg-panel/50">
                  <td className="px-4 py-3 font-semibold text-cream">{s.name}</td>
                  <td className="px-4 py-3 text-muted">{s.email}</td>
                  <td className="px-4 py-3 text-muted">{s.since}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[0.65rem] font-extrabold uppercase tracking-widest ${
                        s.status === "ativa"
                          ? "text-[#7dff8a]"
                          : s.status === "inadimplente"
                            ? "text-spark"
                            : "text-blaze"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[0.65rem] text-muted/50">
          Dados fictícios — painel mockado; a versão real lê do Supabase/Stripe.
        </p>
      </section>
    </div>
  );
}
