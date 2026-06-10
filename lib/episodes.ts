export type Episode = {
  number: number;
  slug: string;
  title: string;
  guests: string[];
  description: string;
  tags: string[];
  duration: string;
  publishedAt: string;
  isPremium: boolean;
  vimeoId: string | null;
  /** hue pair used to generate the mocked cover art */
  art: [string, string];
};

export const FEATURED_VIMEO_ID = "1199912835";

export const episodes: Episode[] = [
  {
    number: 88,
    slug: "ep-88-o-futuro-da-internet",
    title: "O futuro da internet (e por que ninguém está pronto)",
    guests: ["Rafael Quintão"],
    description:
      "IA generativa, plataformas em colapso e a volta dos fóruns: um papo sem filtro sobre para onde a internet está indo — e o que sobra para quem cria conteúdo.",
    tags: ["Tecnologia", "Internet"],
    duration: "1h47",
    publishedAt: "2026-06-04",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ff5a1f", "#3a0d08"],
  },
  {
    number: 87,
    slug: "ep-87-bastidores-do-stand-up",
    title: "Bastidores do stand-up brasileiro",
    guests: ["Lia Munhoz"],
    description:
      "Do open mic ao teatro lotado: o que ninguém conta sobre viver de comédia no Brasil.",
    tags: ["Humor", "Carreira"],
    duration: "1h32",
    publishedAt: "2026-05-28",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ffc933", "#4a2106"],
  },
  {
    number: 86,
    slug: "ep-86-sem-cortes-dinheiro-e-fama",
    title: "Sem cortes: dinheiro, fama e o preço de ser visto",
    guests: ["Caio Bandeira", "Duda Reis"],
    description:
      "Episódio exclusivo para assinantes: a conversa completa, sem edição, sobre quanto se ganha (e quanto se perde) vivendo de internet.",
    tags: ["Negócios", "Internet"],
    duration: "2h15",
    publishedAt: "2026-05-21",
    isPremium: true,
    vimeoId: null,
    art: ["#e8301a", "#2a0a14"],
  },
  {
    number: 85,
    slug: "ep-85-games-como-industria",
    title: "Games: a maior indústria que ninguém respeita",
    guests: ["Tiago Forte"],
    description:
      "Um desenvolvedor brasileiro explica por que o mercado de games fatura mais que cinema e música juntos — e segue sendo tratado como brincadeira.",
    tags: ["Games", "Tecnologia"],
    duration: "1h54",
    publishedAt: "2026-05-14",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ff7847", "#1c1030"],
  },
  {
    number: 84,
    slug: "ep-84-neurociencia-do-vicio",
    title: "A neurociência do vício em telas",
    guests: ["Dra. Marina Sales"],
    description:
      "O que o scroll infinito faz com o seu cérebro, explicado por quem pesquisa dopamina há quinze anos.",
    tags: ["Ciência", "Saúde"],
    duration: "1h41",
    publishedAt: "2026-05-07",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ffb347", "#33170a"],
  },
  {
    number: 83,
    slug: "ep-83-sem-cortes-bastidores-da-midia",
    title: "Sem cortes: os bastidores da grande mídia",
    guests: ["Henrique Vilela"],
    description:
      "Exclusivo: um ex-editor de redação conta o que decide o que vira notícia no Brasil. Sem cortes, sem pauta combinada.",
    tags: ["Mídia", "Internet"],
    duration: "2h03",
    publishedAt: "2026-04-30",
    isPremium: true,
    vimeoId: null,
    art: ["#e8301a", "#10101e"],
  },
  {
    number: 82,
    slug: "ep-82-musica-no-streaming",
    title: "Viver de música na era do streaming",
    guests: ["Nina Castelo"],
    description:
      "Royalties de centavos, turnês caras e fãs que pagam: a matemática real de ser músico independente em 2026.",
    tags: ["Música", "Negócios"],
    duration: "1h38",
    publishedAt: "2026-04-23",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ff5a1f", "#241430"],
  },
  {
    number: 81,
    slug: "ep-81-cinema-brasileiro",
    title: "Cinema brasileiro: renascimento ou bolha?",
    guests: ["Pedro Lacerda"],
    description:
      "Depois dos prêmios internacionais, o que falta para o cinema nacional virar indústria de verdade?",
    tags: ["Cinema", "Cultura"],
    duration: "1h29",
    publishedAt: "2026-04-16",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ffc933", "#301708"],
  },
  {
    number: 80,
    slug: "ep-80-sem-cortes-ia-e-trabalho",
    title: "Sem cortes: IA vai acabar com o seu emprego?",
    guests: ["Camila Drummond", "Rafael Quintão"],
    description:
      "Episódio premium: duas horas de debate honesto sobre automação, renda e o que fazer agora — com as partes que não dá para publicar no YouTube.",
    tags: ["Tecnologia", "Carreira"],
    duration: "2h22",
    publishedAt: "2026-04-09",
    isPremium: true,
    vimeoId: null,
    art: ["#ff7847", "#2a0a14"],
  },
  {
    number: 79,
    slug: "ep-79-empreender-no-brasil",
    title: "Empreender no Brasil é para os fortes",
    guests: ["Júlia Sampaio"],
    description:
      "Da falência aos oito dígitos: a história real de quem construiu empresa em ambiente hostil.",
    tags: ["Negócios", "Carreira"],
    duration: "1h51",
    publishedAt: "2026-04-02",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ffb347", "#0e1a24"],
  },
  {
    number: 78,
    slug: "ep-78-exploracao-espacial",
    title: "A nova corrida espacial é privada",
    guests: ["Dr. Otávio Nunes"],
    description:
      "Foguetes reutilizáveis, mineração de asteroides e o papel do Brasil na economia orbital.",
    tags: ["Ciência", "Tecnologia"],
    duration: "1h44",
    publishedAt: "2026-03-26",
    isPremium: false,
    vimeoId: FEATURED_VIMEO_ID,
    art: ["#ff5a1f", "#101024"],
  },
  {
    number: 77,
    slug: "ep-77-sem-cortes-religiao-e-ciencia",
    title: "Sem cortes: religião × ciência",
    guests: ["Padre Anselmo", "Dra. Marina Sales"],
    description:
      "O debate mais pedido pela audiência, na íntegra e sem edição. Exclusivo para assinantes.",
    tags: ["Ciência", "Cultura"],
    duration: "2h31",
    publishedAt: "2026-03-19",
    isPremium: true,
    vimeoId: null,
    art: ["#e8301a", "#1c1030"],
  },
];

export const featured = episodes[0];

export const allTags = [...new Set(episodes.flatMap((e) => e.tags))].sort();

export function bySlug(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** mocked "continue watching" state for the fake logged-in user */
export const continueWatching: { slug: string; progress: number }[] = [
  { slug: "ep-87-bastidores-do-stand-up", progress: 0.62 },
  { slug: "ep-85-games-como-industria", progress: 0.31 },
  { slug: "ep-82-musica-no-streaming", progress: 0.86 },
];
