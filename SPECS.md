# Bruno Aiub Show — Plataforma de Streaming

Especificação do produto. "Netflix particular" para distribuição dos episódios do
Bruno Aiub Show, com vídeos hospedados no Vimeo e site próprio.

## 1. Visão geral

- **Modelo de acesso:** híbrido — parte do catálogo é aberta (free, exige apenas
  cadastro ou nem isso, ver §4), episódios exclusivos são premium (assinatura).
- **Monetização:** assinatura **mensal de R$ 29,90** via Stripe (sem plano
  anual no MVP; a modelagem deve permitir adicionar outros planos depois).
- **Plataforma:** web responsivo (desktop, tablet, mobile). Sem apps nativos ou
  apps de TV no escopo.
- **Catálogo:** episódios estilo podcast — lista cronológica, com convidado(s),
  tema, tags. Sem estrutura de séries/temporadas.
- **Idioma:** pt-BR.

## 2. Stack

| Camada | Tecnologia |
|---|---|
| Frontend/SSR | Next.js (App Router) + TypeScript + Tailwind CSS |
| Auth, banco, storage | Supabase (Postgres + RLS, Supabase Auth, Storage para capas) |
| Pagamentos | Stripe (Checkout + Customer Portal + webhooks) |
| Vídeo | Vimeo Standard/Advanced — embeds privados restritos por domínio |
| Deploy | Vercel |

## 3. Integração com Vimeo

- Vídeos enviados ao Vimeo com privacidade **"Hide from Vimeo"** e embed
  **restrito ao domínio** da plataforma (whitelist de domínio no Vimeo).
- O site embeda o player do Vimeo (`player.vimeo.com`) na página do episódio.
- Cada episódio no banco guarda o `vimeo_video_id`; o admin cola o link/ID do
  Vimeo ao cadastrar o episódio (sem upload pelo site no MVP).
- Eventos do player (Vimeo Player SDK: `timeupdate`, `ended`) alimentam o
  progresso de exibição (§5).
- **Requisito de conta:** plano Vimeo Standard ou superior (privacidade por
  domínio não existe no plano Free/Starter — confirmar limites do plano atual).
- A página do episódio premium só renderiza o embed se o usuário tiver
  assinatura ativa (checagem server-side). A restrição por domínio do Vimeo é a
  segunda camada; nenhum ID de vídeo premium aparece em HTML servido a quem não
  assina.

## 4. Modelo de acesso

| Conteúdo | Visitante (sem conta) | Cadastrado (free) | Assinante |
|---|---|---|---|
| Home/catálogo (vitrine, metadados, capas) | ✅ | ✅ | ✅ |
| Episódios free | ✅ assiste | ✅ assiste | ✅ assiste |
| Episódios premium | ❌ vê chamada para assinar | ❌ vê paywall | ✅ assiste |
| Progresso, favoritos, comentários | ❌ | ✅ | ✅ |

(Decisão de detalhe: episódios free podem ser assistidos sem login para reduzir
fricção; recursos pessoais exigem conta.)

## 5. Funcionalidades

### MVP (v1)

1. **Catálogo** — home com destaque (hero), lista de episódios mais recentes,
   seção "premium" e badge free/premium em cada card.
2. **Página do episódio** — player embedado, título, descrição, convidado(s),
   data, tags, duração.
3. **Auth** — cadastro/login com e-mail+senha e Google (Supabase Auth).
4. **Assinatura Stripe** — checkout do plano mensal, webhook
   (`checkout.session.completed`, `customer.subscription.updated/deleted`)
   sincronizando status no banco; Stripe Customer Portal para cancelar/trocar
   cartão (sem tela própria de billing).
5. **Paywall** — episódio premium bloqueado server-side para não-assinantes,
   com CTA de assinatura.
6. **Continuar assistindo** — progresso salvo por episódio; fila "continue de
   onde parou" na home (só logado).
7. **Busca e filtros** — busca por título/convidado/tema; filtro por tag.
   Postgres full-text search (sem serviço externo).
8. **Painel admin** — CRUD de episódios (título, descrição, convidados, tags,
   capa, ID Vimeo, free/premium, data de publicação, rascunho/publicado),
   lista de assinantes com status. Acesso por flag `is_admin` — equipe pequena,
   todos com acesso total (sem roles diferenciadas).

### Adicionado ao escopo (decidido em 2026-06-09)

- **Página "Ao vivo" (`/ao-vivo`) estilo Twitch/Kick** — player grande +
  chat ao vivo em coluna fixa à direita (badges de mod/assinante, auto-scroll
  com pausa, input de mensagem), barra do canal com viewers/uptime e botões
  seguir/inscrever-se. No mock o chat é simulado no client; na implementação
  real, chat via Supabase Realtime e transmissão via Vimeo Live (exige plano
  Vimeo com live streaming).

### v2 (pós-lançamento)

- **Favoritos / minha lista**
- **Comentários por episódio** (com moderação no admin)
- E-mail transacional além do padrão (boas-vindas, novo episódio)
- Plano anual / promoções, se fizer sentido

## 6. Modelo de dados (Supabase/Postgres)

```
profiles        id (= auth.users.id), display_name, avatar_url, is_admin
episodes        id, title, slug, description, vimeo_video_id, cover_path,
                duration_seconds, guests text[], tags text[], is_premium,
                published_at, status (draft|published)
subscriptions   user_id, stripe_customer_id, stripe_subscription_id,
                status (active|past_due|canceled|...), current_period_end
watch_progress  user_id, episode_id, position_seconds, completed, updated_at
favorites       user_id, episode_id, created_at          -- v2
comments        id, user_id, episode_id, body, status, created_at  -- v2
```

- **RLS em tudo.** `episodes` publicados são legíveis por todos, mas o campo
  `vimeo_video_id` de episódios premium só é exposto via rota server-side que
  valida assinatura (nunca via select direto do client).
- Escrita em `episodes` e leitura de `subscriptions` alheias: só `is_admin`.
- `watch_progress`/`favorites`/`comments`: cada usuário só lê/escreve os seus.

## 7. Visual

- **Dark theme** estilo streaming, seguindo a identidade do logo: fundo escuro
  (grafite/preto com textura sutil), **laranja/vermelho** como cor de destaque
  (CTAs, badges premium, hover), toques de amarelo dos detalhes do logo.
- Tipografia display forte para títulos (eco do lettering "BRUNO AIUB SHOW"),
  sans legível para corpo.
- Cards de episódio com capa 16:9, hero com episódio em destaque.

## 8. Rotas principais

```
/                    home / vitrine
/episodios           catálogo completo + busca/filtros
/episodio/[slug]     página do episódio (player ou paywall)
/assinar             página de venda + Stripe Checkout
/conta               perfil, status da assinatura (link p/ Customer Portal)
/entrar, /cadastrar  auth
/admin               painel (episódios, assinantes)
/api/stripe/webhook  webhooks Stripe
```

## 9. Riscos e observações

- **Proteção de vídeo é dissuasão, não DRM.** Embed privado por domínio impede
  o uso casual fora do site, mas não impede gravação de tela. DRM real exigiria
  Vimeo OTT/enterprise — fora do escopo decidido.
- **Plano Vimeo:** confirmar que o plano contratado suporta privacidade por
  domínio e o volume de armazenamento/banda esperado antes do lançamento.
- **Stripe + Brasil:** plano mensal em BRL via cartão. Pix não entra no MVP
  (suporte do Stripe a Pix recorrente é limitado); se Pix for essencial,
  reavaliar Mercado Pago como gateway adicional na v2.
- **Webhooks Stripe são a fonte da verdade** do status de assinatura — nunca
  confiar só no redirect de sucesso do checkout.
