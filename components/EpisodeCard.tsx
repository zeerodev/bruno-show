import Link from "next/link";
import type { Episode } from "@/lib/episodes";

function CoverArt({ ep }: { ep: Episode }) {
  const [a, b] = ep.art;
  return (
    <div
      className="relative aspect-video overflow-hidden"
      style={{
        background: `radial-gradient(120% 160% at 85% -20%, ${a} 0%, transparent 55%), radial-gradient(140% 140% at 0% 110%, ${a}33 0%, transparent 50%), linear-gradient(155deg, ${b} 0%, #0a0a0c 90%)`,
      }}
    >
      <span
        aria-hidden
        className="display cover-num absolute -bottom-4 -right-1 text-[5.2rem] leading-none"
        style={{ color: `${a}2e`, WebkitTextStroke: `1px ${a}66` }}
      >
        {ep.number}
      </span>
      <span className="display absolute left-3 top-3 text-xs text-cream/80">
        EP {ep.number}
      </span>

      <span className="absolute bottom-3 left-3 rounded-sm bg-ink/70 px-1.5 py-0.5 text-[0.65rem] font-bold tracking-wider text-cream/90 backdrop-blur-sm">
        {ep.duration}
      </span>

      <span className="absolute right-3 top-3">
        {ep.isPremium ? (
          <span className="badge-premium">
            <LockIcon /> Premium
          </span>
        ) : (
          <span className="badge-free">Free</span>
        )}
      </span>

      <span className="play-overlay absolute inset-0 grid place-items-center bg-ink/45">
        <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-spark to-blaze text-ink shadow-lg">
          {ep.isPremium ? <LockIcon size={18} /> : <PlayIcon size={18} />}
        </span>
      </span>
    </div>
  );
}

export default function EpisodeCard({
  ep,
  progress,
  className = "",
}: {
  ep: Episode;
  progress?: number;
  className?: string;
}) {
  return (
    <Link href={`/episodio/${ep.slug}`} className={`ep-card ${className}`}>
      <CoverArt ep={ep} />
      {progress !== undefined && (
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-cream">
          {ep.title}
        </h3>
        <p className="mt-1.5 truncate text-xs font-medium text-muted">
          com {ep.guests.join(" e ")}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ep.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function PlayIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5.14v13.72L19 12 8 5.14z" />
    </svg>
  );
}

export function LockIcon({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z" />
    </svg>
  );
}
