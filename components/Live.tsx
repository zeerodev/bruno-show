"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { episodes, FEATURED_VIMEO_ID } from "@/lib/episodes";

/* ---- mock do chat ------------------------------------------------------ */

type Badge = "mod" | "sub" | null;

type ChatMessage = {
  id: number;
  user: string;
  color: string;
  badge: Badge;
  text: string;
  subNotice?: boolean;
};

const USERS: { user: string; color: string; badge: Badge }[] = [
  { user: "pipoqueiro77", color: "#ff8a5c", badge: "sub" },
  { user: "thai_gamer", color: "#5cd6ff", badge: null },
  { user: "ModAna", color: "#7dff8a", badge: "mod" },
  { user: "zecaplays", color: "#ffd95c", badge: null },
  { user: "luanafps", color: "#ff5c9e", badge: "sub" },
  { user: "cafezin", color: "#c39bff", badge: null },
  { user: "brunodefender", color: "#ffb35c", badge: "sub" },
  { user: "kct_kct", color: "#8affd6", badge: null },
  { user: "ModRodrigo", color: "#7dff8a", badge: "mod" },
  { user: "vivi_clips", color: "#ff7d7d", badge: "sub" },
];

const LINES = [
  "KEKW",
  "esse convidado é brabo demais 🔥",
  "AIUBA AIUBA AIUBA",
  "vim da notificação, cheguei atrasado?",
  "✦ pipoca pronta ✦",
  "concordo demais com isso",
  "clipa isso ModAna",
  "LULW",
  "o sem cortes desse vai ser histórico",
  "primeira vez aqui, que papo bom",
  "fala da época do rádio!!",
  "🔥🔥🔥🔥🔥",
  "esse tema rende mais 1h fácil",
  "alguém tem o link do estudo que ele citou?",
  "assinei ontem, valeu cada centavo",
  "KEKW KEKW KEKW",
  "manda salve pro interior de SP",
  "gg",
  "esse show tá ABSURDO hoje",
  "pergunta do chat: e a IA nisso tudo?",
];

function buildMessage(id: number): ChatMessage {
  const u = USERS[id % USERS.length];
  if (id % 11 === 7) {
    return {
      id,
      ...u,
      badge: "sub",
      text: `acabou de se inscrever! Já são ${(id % 9) + 2} meses no clube ✦`,
      subNotice: true,
    };
  }
  return { id, ...u, text: LINES[(id * 7 + 3) % LINES.length] };
}

function BadgeIcon({ badge }: { badge: Badge }) {
  if (badge === "mod")
    return (
      <span
        title="Moderador"
        className="inline-grid size-[15px] shrink-0 place-items-center rounded-sm bg-[#26a65b] text-[0.5rem] text-white"
      >
        ⚔
      </span>
    );
  if (badge === "sub")
    return (
      <span
        title="Assinante"
        className="inline-grid size-[15px] shrink-0 place-items-center rounded-sm bg-gradient-to-br from-spark to-blaze text-[0.5rem] text-ink"
      >
        ✦
      </span>
    );
  return null;
}

function LiveChat({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    Array.from({ length: 16 }, (_, i) => buildMessage(i)),
  );
  const [draft, setDraft] = useState("");
  const [paused, setPaused] = useState(false);
  const nextId = useRef(16);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(
      () => {
        setMessages((prev) =>
          [...prev, buildMessage(nextId.current++)].slice(-90),
        );
      },
      1200 + Math.random() * 1500,
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!paused && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, paused]);

  function onScroll() {
    const el = scrollRef.current;
    if (!el) return;
    setPaused(el.scrollHeight - el.scrollTop - el.clientHeight >= 60);
  }

  function send() {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) =>
      [
        ...prev,
        {
          id: nextId.current++,
          user: "você",
          color: "#ffc933",
          badge: "sub" as Badge,
          text,
        },
      ].slice(-90),
    );
    setDraft("");
    setPaused(false);
  }

  return (
    <aside className="flex h-[60vh] flex-col border-t border-line bg-coal lg:h-[calc(100vh-4rem)] lg:border-l lg:border-t-0">
      {/* cabeçalho do chat, como na Twitch */}
      <div className="grid grid-cols-[2rem_1fr_2rem] items-center border-b border-line px-2 py-2.5">
        <button
          onClick={onClose}
          title="Recolher chat"
          className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-panel hover:text-cream"
        >
          ⇥
        </button>
        <p className="text-center text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-muted">
          Chat da transmissão
        </p>
        <button
          title="Usuários no chat (mock)"
          className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-panel hover:text-cream"
        >
          ☰
        </button>
      </div>

      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="relative min-h-0 flex-1 overflow-y-auto px-2.5 py-2"
      >
        {/* mensagem fixada */}
        <div className="mb-2 rounded-md border-l-4 border-ember bg-panel px-3 py-2 text-[0.72rem] leading-relaxed text-muted">
          <span className="font-extrabold text-ember">📌 Fixado:</span> live de
          quinta! O episódio completo entra no catálogo amanhã. Sem spoiler do
          convidado 🤫
        </div>

        <ul>
          {messages.map((m) =>
            m.subNotice ? (
              <li
                key={m.id}
                className="my-1.5 rounded-md border-l-4 border-spark bg-panel/80 px-3 py-2 text-[0.78rem] leading-snug"
              >
                <span className="mr-1 inline-flex translate-y-0.5 items-center">
                  <BadgeIcon badge="sub" />
                </span>
                <span className="font-extrabold" style={{ color: m.color }}>
                  {m.user}
                </span>{" "}
                <span className="text-cream/90">{m.text}</span>
              </li>
            ) : (
              <li
                key={m.id}
                className="-mx-1 rounded px-1 py-[3px] text-[0.78rem] leading-snug transition-colors hover:bg-panel/70"
              >
                <span className="mr-1 inline-flex translate-y-0.5 items-center gap-1">
                  <BadgeIcon badge={m.badge} />
                </span>
                <span className="font-extrabold" style={{ color: m.color }}>
                  {m.user}
                </span>
                <span className="text-muted">: </span>
                <span className="break-words text-cream/90">{m.text}</span>
              </li>
            ),
          )}
        </ul>
      </div>

      {paused && (
        <button
          onClick={() => {
            setPaused(false);
            scrollRef.current?.scrollTo({
              top: scrollRef.current.scrollHeight,
            });
          }}
          className="mx-3 -mt-10 rounded-md border border-line bg-panel/95 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-spark shadow-lg"
        >
          Chat pausado — voltar pro fim ↓
        </button>
      )}

      {/* input estilo Twitch: campo com emote, linha de baixo com pontos + botão Chat */}
      <div className="border-t border-line p-2.5">
        <div className="relative">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Mande uma mensagem"
            className="w-full rounded-md border border-line bg-panel py-2.5 pl-3 pr-10 text-[0.8rem] text-cream placeholder:text-muted/50 focus:border-ember focus:outline-none"
          />
          <button
            title="Emotes (mock)"
            className="absolute right-1.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted transition-colors hover:bg-coal hover:text-spark"
          >
            🙂
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <button
            title="Pontos do canal (mock)"
            className="chip !cursor-default !border-transparent !bg-transparent !px-1 !text-[0.65rem] !text-spark"
          >
            ✦ 1.240
          </button>
          <div className="flex items-center gap-1.5">
            <button
              title="Configurações do chat (mock)"
              className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-panel hover:text-cream"
            >
              ⚙
            </button>
            <button onClick={send} className="btn-primary !px-4 !py-1.5 !text-[0.65rem]">
              Chat
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ---- rail esquerdo, como o "canais recomendados" da Twitch -------------- */

function LeftRail() {
  const vods = episodes.slice(1, 7);
  return (
    <nav className="hidden border-r border-line bg-coal xl:flex xl:h-[calc(100vh-4rem)] xl:flex-col xl:overflow-y-auto">
      <p className="px-4 pb-2 pt-4 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
        Mais do show
      </p>

      {/* o canal, ao vivo agora */}
      <Link
        href="/ao-vivo"
        className="flex items-center gap-3 px-4 py-2 transition-colors hover:bg-panel"
      >
        <span className="relative shrink-0">
          <span className="grid size-9 place-items-center rounded-full border-2 border-blaze bg-gradient-to-br from-panel to-ink">
            <span className="display text-[0.7rem] text-ember">BA</span>
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.78rem] font-extrabold text-cream">
            Bruno Aiub
          </span>
          <span className="block truncate text-[0.68rem] text-muted">
            Papo reto
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-[0.7rem] font-bold text-cream">
          <span className="size-2 rounded-full bg-blaze" /> 4,2 mil
        </span>
      </Link>

      <p className="px-4 pb-2 pt-5 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
        VODs recentes
      </p>
      {vods.map((ep) => (
        <Link
          key={ep.slug}
          href={`/episodio/${ep.slug}`}
          className="flex items-center gap-3 px-4 py-2 transition-colors hover:bg-panel"
        >
          <span
            className="grid size-9 shrink-0 place-items-center rounded-full"
            style={{
              background: `linear-gradient(145deg, ${ep.art[0]}55, ${ep.art[1]})`,
            }}
          >
            <span className="display text-[0.7rem] text-cream/90">
              {ep.number}
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.78rem] font-semibold text-cream/90">
              {ep.title}
            </span>
            <span className="block truncate text-[0.68rem] text-muted">
              VOD · {ep.duration}
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}

/* ---- barra do canal, anatomia da Twitch --------------------------------- */

function ChannelBar() {
  const [viewers, setViewers] = useState(4271);
  const [following, setFollowing] = useState(false);
  const [seconds, setSeconds] = useState(4920);

  useEffect(() => {
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    const drift = setInterval(
      () =>
        setViewers((v) =>
          Math.max(3500, v + Math.round(Math.random() * 90 - 40)),
        ),
      5000,
    );
    return () => {
      clearInterval(tick);
      clearInterval(drift);
    };
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");

  return (
    <div className="flex flex-wrap items-start gap-4 px-4 py-4 sm:px-6">
      <div className="relative shrink-0">
        <span className="grid size-[60px] place-items-center rounded-full border-[3px] border-blaze bg-gradient-to-br from-panel to-coal">
          <span className="display text-lg text-ember">BA</span>
        </span>
        <span className="display absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-outline bg-blaze px-1.5 py-px text-[0.55rem] text-cream">
          AO VIVO
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-base font-extrabold text-cream">
          Bruno Aiub <span className="text-[#a85cff]">✔</span>
        </p>
        <h1 className="mt-0.5 truncate text-sm font-semibold text-cream/90">
          Reagindo às notícias da semana + perguntas do chat
        </h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <Link href="/episodios" className="font-bold text-ember hover:underline">
            Papo reto
          </Link>
          <span className="chip !cursor-default !py-0.5 !text-[0.6rem]">Português</span>
          <span className="chip !cursor-default !py-0.5 !text-[0.6rem]">Podcast</span>
          <span className="chip !cursor-default !py-0.5 !text-[0.6rem]">IRL</span>
        </p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFollowing((f) => !f)}
            className={`btn-ghost !px-4 !py-2 !text-[0.65rem] ${following ? "!border-ember !text-ember" : ""}`}
          >
            {following ? "♥ Seguindo" : "♡ Seguir"}
          </button>
          <Link href="/assinar" className="btn-primary !px-4 !py-2 !text-[0.65rem]">
            ✦ Inscrever-se
          </Link>
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="flex items-center gap-1 text-blaze">
            <PersonIcon /> {viewers.toLocaleString("pt-BR")}
          </span>
          <span className="font-mono text-muted/80">
            {h}:{m}:{s}
          </span>
          <button
            title="Compartilhar (mock)"
            className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-panel hover:text-cream"
          >
            ↗
          </button>
        </div>
      </div>
    </div>
  );
}

function PersonIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4 0-8 2-8 5v3h16v-3c0-3-4-5-8-5Z" />
    </svg>
  );
}

/* ---- painel "Sobre", como os panels da Twitch --------------------------- */

function AboutPanel() {
  return (
    <div className="mx-4 mb-8 mt-2 sm:mx-6">
      <h2 className="text-sm font-extrabold text-cream">Sobre Bruno Aiub</h2>
      <div className="mt-3 rounded-lg border border-line bg-panel p-5">
        <p className="text-xs font-bold text-muted">
          <span className="text-cream">412 mil</span> seguidores
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Live toda quinta às 20h: notícias da semana, perguntas do chat e
          convidados surpresa. O episódio completo (e o sem cortes) entra no
          catálogo na sexta de manhã.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="chip">▶ YouTube</span>
          <span className="chip">𝕏 Twitter</span>
          <span className="chip">◎ Instagram</span>
          <span className="chip">✉ Contato</span>
        </div>
        <p className="mt-4 text-[0.65rem] text-muted/50">
          Transmissão simulada para demonstração — usa o vídeo demo do Vimeo no
          lugar do sinal ao vivo.
        </p>
      </div>
    </div>
  );
}

/* ---- página ------------------------------------------------------------ */

export default function Live() {
  const [theater, setTheater] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);

  const cols = chatOpen
    ? theater
      ? "lg:grid-cols-[1fr_340px]"
      : "lg:grid-cols-[1fr_340px] xl:grid-cols-[240px_1fr_340px]"
    : theater
      ? "lg:grid-cols-[1fr]"
      : "lg:grid-cols-[1fr] xl:grid-cols-[240px_1fr]";

  return (
    <div className={`lg:grid ${cols}`}>
      {!theater && <LeftRail />}

      <div className="flex flex-col bg-ink lg:h-[calc(100vh-4rem)] lg:min-h-0 lg:overflow-y-auto">
        <div className={`relative bg-black ${theater ? "lg:flex-1" : ""}`}>
          <div
            className={`relative w-full ${
              theater
                ? "aspect-video lg:aspect-auto lg:h-full"
                : "mx-auto aspect-video max-h-[70vh]"
            }`}
          >
            <iframe
              src={`https://player.vimeo.com/video/${FEATURED_VIMEO_ID}?autoplay=1&muted=1`}
              className="absolute inset-0 size-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Transmissão ao vivo — Bruno Aiub Show"
            />
            <span className="display pointer-events-none absolute left-3 top-3 z-10 rounded-sm bg-blaze px-2 py-0.5 text-[0.65rem] text-cream shadow-md">
              AO VIVO
            </span>
            <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
              {!chatOpen && (
                <button
                  onClick={() => setChatOpen(true)}
                  title="Mostrar chat"
                  className="flex items-center gap-1.5 rounded-md border border-line bg-ink/80 px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-widest text-muted backdrop-blur-sm transition-colors hover:border-ember hover:text-cream"
                >
                  ⇤ Chat
                </button>
              )}
              <button
                onClick={() => setTheater((t) => !t)}
                title={theater ? "Sair do modo teatro" : "Modo teatro"}
                className="hidden items-center gap-1.5 rounded-md border border-line bg-ink/80 px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-widest text-muted backdrop-blur-sm transition-colors hover:border-ember hover:text-cream lg:flex"
              >
                {theater ? "⊞ Sair do teatro" : "⬛ Modo teatro"}
              </button>
            </div>
          </div>
        </div>

        <div className={theater ? "lg:hidden" : ""}>
          <ChannelBar />
          <AboutPanel />
        </div>
      </div>

      {chatOpen && <LiveChat onClose={() => setChatOpen(false)} />}
    </div>
  );
}
