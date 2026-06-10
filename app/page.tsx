import Link from "next/link";
import EpisodeCard, { PlayIcon, LockIcon } from "@/components/EpisodeCard";
import Row from "@/components/Row";
import Sparkles from "@/components/Sparkles";
import {
  episodes,
  featured,
  continueWatching,
  bySlug,
  formatDate,
} from "@/lib/episodes";

const TICKER_ITEMS = [
  "Episódio novo toda quinta",
  "Sem cortes só no premium",
  "Conversas de verdade",
  "2h+ de papo reto",
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="overflow-hidden border-y border-line/60 bg-coal py-3">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="display flex items-center gap-6 whitespace-nowrap pr-6 text-sm text-muted/70"
          >
            {item}
            <span className="text-ember">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-atmo relative overflow-hidden">
      <div aria-hidden className="circuit absolute inset-0" />
      <Sparkles />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-8 lg:grid-cols-[5fr_6fr] lg:py-20">
        <div>
          <p className="reveal d1 flex items-center gap-2.5">
            <span className="live-dot" />
            <span className="kicker text-spark">
              No ar · Episódio {featured.number}
            </span>
          </p>

          <h1 className="display reveal d2 mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
            <span className="sticker-text">{featured.title.split("(")[0]}</span>
            <span className="sticker-text-fire">
              {featured.title.includes("(")
                ? `(${featured.title.split("(")[1]}`
                : ""}
            </span>
          </h1>

          <p className="reveal d3 mt-5 max-w-md text-[0.95rem] leading-relaxed text-muted">
            {featured.description}
          </p>

          <div className="reveal d3 mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
            <span className="chip !cursor-default">
              com {featured.guests.join(" e ")}
            </span>
            <span className="chip !cursor-default">{featured.duration}</span>
            <span className="chip !cursor-default">
              {formatDate(featured.publishedAt)}
            </span>
          </div>

          <div className="reveal d4 mt-8 flex flex-wrap gap-3">
            <Link href={`/episodio/${featured.slug}`} className="btn-primary">
              <PlayIcon /> Assistir agora
            </Link>
            <Link href="/assinar" className="btn-ghost">
              <LockIcon size={13} /> Ver sem cortes
            </Link>
          </div>
        </div>

        <div className="reveal d5 glow-frame">
          <div className="bg-ink">
            <div className="relative aspect-video">
              <iframe
                src={`https://player.vimeo.com/video/${featured.vimeoId}`}
                className="absolute inset-0 size-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={`Episódio ${featured.number} — ${featured.title}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PremiumBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-8">
      <div className="relative overflow-hidden rounded-lg border border-line bg-gradient-to-br from-panel via-coal to-[#1c0d06] px-6 py-12 sm:px-12">
        <span
          aria-hidden
          className="display stroke-text pointer-events-none absolute -right-4 -top-8 select-none text-[8rem] leading-none sm:text-[11rem]"
        >
          Sem cortes
        </span>
        <Sparkles count={4} />
        <div className="relative max-w-xl">
          <p className="kicker text-spark">Bruno Aiub Show Premium</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">
            <span className="sticker-text">A conversa inteira.</span>{" "}
            <span className="sticker-text-fire">Sem edição.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Episódios sem cortes, bastidores e acesso antecipado. Cancele
            quando quiser.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/assinar" className="btn-primary">
              Assinar por R$ 29,90/mês
            </Link>
            <span className="text-xs text-muted">sem fidelidade</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const watching = continueWatching
    .map(({ slug, progress }) => ({ ep: bySlug(slug), progress }))
    .filter((w) => w.ep !== undefined);

  const latest = episodes.filter((e) => !e.isPremium).slice(0, 6);
  const premium = episodes.filter((e) => e.isPremium);

  return (
    <div className="flex flex-col gap-16 pb-20">
      <div>
        <Hero />
        <Ticker />
      </div>

      <Row kicker="Sua fila" title="Continue assistindo">
        {watching.map(({ ep, progress }) => (
          <EpisodeCard
            key={ep!.slug}
            ep={ep!}
            progress={progress}
            className="w-64 sm:w-72"
          />
        ))}
      </Row>

      <Row kicker="Catálogo" title="Mais recentes" href="/episodios">
        {latest.map((ep) => (
          <EpisodeCard key={ep.slug} ep={ep} className="w-64 sm:w-72" />
        ))}
      </Row>

      <Row kicker="Exclusivo" title="Só para assinantes" href="/assinar">
        {premium.map((ep) => (
          <EpisodeCard key={ep.slug} ep={ep} className="w-64 sm:w-72" />
        ))}
      </Row>

      <PremiumBanner />
    </div>
  );
}
