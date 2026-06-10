import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import EpisodeCard, { LockIcon } from "@/components/EpisodeCard";
import EpisodePlayer from "@/components/EpisodePlayer";
import Row from "@/components/Row";
import { episodes, bySlug, formatDate } from "@/lib/episodes";

export function generateStaticParams() {
  return episodes.map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ep = bySlug(slug);
  return { title: ep ? `${ep.title} — Bruno Aiub Show` : "Episódio" };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ep = bySlug(slug);
  if (!ep) notFound();

  const related = episodes
    .filter((e) => e.slug !== ep.slug && e.tags.some((t) => ep.tags.includes(t)))
    .slice(0, 6);

  return (
    <div className="pb-24">
      <div className="hero-atmo">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
          <Link
            href="/episodios"
            className="text-xs font-bold uppercase tracking-widest text-muted transition-colors hover:text-ember"
          >
            ← Episódios
          </Link>

          <div className="glow-frame reveal d1 mt-6">
            <div className="bg-ink">
              <EpisodePlayer
                vimeoId={ep.vimeoId}
                isPremium={ep.isPremium}
                number={ep.number}
                title={ep.title}
              />
            </div>
          </div>

          <div className="reveal d2 mt-8 flex flex-wrap items-center gap-2">
            <span className="display text-sm text-ember">EP {ep.number}</span>
            {ep.isPremium ? (
              <span className="badge-premium">
                <LockIcon /> Premium
              </span>
            ) : (
              <span className="badge-free">Free</span>
            )}
            <span className="text-xs font-semibold text-muted">
              {formatDate(ep.publishedAt)} · {ep.duration}
            </span>
          </div>

          <h1 className="display reveal d3 mt-4 max-w-3xl text-3xl sm:text-4xl">
            {ep.title}
          </h1>

          <p className="reveal d3 mt-3 text-sm font-bold text-spark">
            com {ep.guests.join(" e ")}
          </p>

          <p className="reveal d4 mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            {ep.description}
          </p>

          <div className="reveal d4 mt-6 flex flex-wrap gap-2">
            {ep.tags.map((t) => (
              <span key={t} className="chip !cursor-default">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <Row kicker="Relacionados" title="Quem viu este, viu também">
            {related.map((r) => (
              <EpisodeCard key={r.slug} ep={r} className="w-64 sm:w-72" />
            ))}
          </Row>
        </div>
      )}
    </div>
  );
}
