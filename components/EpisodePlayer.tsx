"use client";

import Link from "next/link";
import { LockIcon } from "@/components/EpisodeCard";
import { useMockUser } from "@/lib/mock-auth";
import { FEATURED_VIMEO_ID } from "@/lib/episodes";

function Paywall({ epNumber }: { epNumber: number }) {
  return (
    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-panel via-coal to-[#220b05]">
      <span
        aria-hidden
        className="display stroke-text pointer-events-none absolute -bottom-10 -right-2 select-none text-[11rem] leading-none"
      >
        {epNumber}
      </span>
      <div className="absolute inset-0 grid place-items-center">
        <div className="px-6 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-outline bg-gradient-to-br from-spark to-blaze text-outline shadow-[3px_4px_0_rgba(0,0,0,0.5)]">
            <LockIcon size={24} />
          </span>
          <p className="display sticker-text mt-5 text-2xl sm:text-3xl">
            Episódio exclusivo
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Este episódio sem cortes está disponível apenas para assinantes do
            plano premium.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/assinar" className="btn-primary">
              Assinar por R$ 29,90/mês
            </Link>
            <Link href="/entrar" className="btn-ghost !px-4 !py-2 !text-[0.7rem]">
              Já assino — entrar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EpisodePlayer({
  vimeoId,
  isPremium,
  number,
  title,
}: {
  vimeoId: string | null;
  isPremium: boolean;
  number: number;
  title: string;
}) {
  const user = useMockUser();
  const unlocked =
    !isPremium || user?.role === "premium" || user?.role === "admin";

  if (!unlocked) {
    return <Paywall epNumber={number} />;
  }

  return (
    <div className="relative aspect-video">
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId ?? FEATURED_VIMEO_ID}`}
        className="absolute inset-0 size-full"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        title={`Episódio ${number} — ${title}`}
      />
      {isPremium && (
        <span className="badge-premium absolute right-3 top-3 z-10">
          <LockIcon /> Desbloqueado
        </span>
      )}
    </div>
  );
}
