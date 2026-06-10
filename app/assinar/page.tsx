import type { Metadata } from "next";
import Link from "next/link";
import { PlayIcon } from "@/components/EpisodeCard";

export const metadata: Metadata = {
  title: "Assinar — Bruno Aiub Show",
};

const PERKS = [
  {
    title: "Episódios sem cortes",
    desc: "A conversa completa, do jeito que aconteceu — sem edição e sem filtro.",
  },
  {
    title: "Acesso antecipado",
    desc: "Assista aos episódios novos antes de irem ao ar para o público geral.",
  },
  {
    title: "Bastidores e extras",
    desc: "O que acontece antes e depois da gravação, só para quem é de casa.",
  },
  {
    title: "Continue de onde parou",
    desc: "Seu progresso salvo em qualquer dispositivo, no navegador.",
  },
];

export default function AssinarPage() {
  return (
    <div className="hero-atmo relative overflow-hidden pb-24">
      <div aria-hidden className="circuit absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker reveal d1 text-spark">Premium</p>
          <h1 className="display reveal d2 mt-3 text-4xl sm:text-6xl">
            A conversa{" "}
            <span className="bg-gradient-to-r from-spark via-ember to-blaze bg-clip-text text-transparent">
              inteira
            </span>
          </h1>
          <p className="reveal d3 mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Um plano só, sem pegadinha: tudo que é gravado, você assiste.
            Cancele quando quiser, direto na sua conta.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 lg:grid-cols-[3fr_2fr]">
          <div className="reveal d4 grid gap-4 sm:grid-cols-2">
            {PERKS.map((perk) => (
              <div
                key={perk.title}
                className="rounded-md border border-line bg-panel/80 p-6 backdrop-blur-sm"
              >
                <span className="text-ember">✦</span>
                <h3 className="mt-3 text-sm font-extrabold text-cream">
                  {perk.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="reveal d5 glow-frame self-start">
            <div className="bg-coal p-8">
              <p className="kicker text-spark">Plano mensal</p>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-sm font-bold text-muted">R$</span>
                <span className="display text-6xl">29</span>
                <span className="display text-2xl text-ember">,90</span>
                <span className="ml-1 text-sm font-semibold text-muted">
                  /mês
                </span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                <li className="flex gap-2">
                  <span className="text-ember">✓</span> Catálogo completo + sem
                  cortes
                </li>
                <li className="flex gap-2">
                  <span className="text-ember">✓</span> Sem fidelidade, cancele
                  quando quiser
                </li>
                <li className="flex gap-2">
                  <span className="text-ember">✓</span> Pagamento seguro via
                  Stripe
                </li>
              </ul>
              <button className="btn-primary mt-8 w-full justify-center">
                Assinar agora
              </button>
              <p className="mt-3 text-center text-[0.65rem] text-muted/60">
                Mock — checkout Stripe entra na implementação real.
              </p>
            </div>
          </div>
        </div>

        <div className="reveal d5 mt-16 text-center">
          <Link href="/episodios" className="btn-ghost">
            <PlayIcon /> Ver episódios gratuitos primeiro
          </Link>
        </div>
      </div>
    </div>
  );
}
