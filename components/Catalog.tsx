"use client";

import { useMemo, useState } from "react";
import EpisodeCard from "@/components/EpisodeCard";
import { episodes, allTags } from "@/lib/episodes";

type Access = "todos" | "free" | "premium";

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [access, setAccess] = useState<Access>("todos");
  const [tag, setTag] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (access === "free" && ep.isPremium) return false;
      if (access === "premium" && !ep.isPremium) return false;
      if (tag && !ep.tags.includes(tag)) return false;
      if (!q) return true;
      const haystack = [ep.title, ...ep.guests, ...ep.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, access, tag]);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por título, convidado ou tema…"
          className="w-full max-w-md rounded-sm border border-line bg-panel px-4 py-3 text-sm font-medium text-cream placeholder:text-muted/60 focus:border-ember focus:outline-none"
        />

        <div className="flex gap-2">
          {(["todos", "free", "premium"] as const).map((a) => (
            <button
              key={a}
              onClick={() => setAccess(a)}
              className={`chip ${access === a ? "chip-active" : ""}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {allTags.map((t) => (
          <button
            key={t}
            onClick={() => setTag(tag === t ? null : t)}
            className={`chip ${tag === t ? "chip-active" : ""}`}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="mt-8 text-xs font-bold uppercase tracking-widest text-muted">
        {results.length}{" "}
        {results.length === 1 ? "episódio encontrado" : "episódios encontrados"}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((ep) => (
          <EpisodeCard key={ep.slug} ep={ep} />
        ))}
      </div>

      {results.length === 0 && (
        <div className="mt-10 rounded-md border border-dashed border-line p-12 text-center">
          <p className="display text-xl text-muted">Nada por aqui</p>
          <p className="mt-2 text-sm text-muted/70">
            Tente outra busca ou limpe os filtros.
          </p>
        </div>
      )}
    </div>
  );
}
