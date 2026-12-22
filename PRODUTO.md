# Nowzecom — O Produto

> Documento de referência: o que é o Nowzecom, para quem ele existe, o que ele
> faz e como se posiciona. Complementa o `docs/PAGINAS_E_FUNCIONALIDADES.md`,
> que detalha página por página a interface.

---

## 1. O que é

**Nowzecom** é uma plataforma SaaS de e-commerce **multi-loja (multi-tenant)**,
no estilo Shopify, feita para o mercado brasileiro. Cada lojista cria sua
própria loja virtual, com:

- **Vitrine pública própria** — com tema personalizável, domínio próprio e
  catálogo completo de produtos.
- **Painel administrativo** — onde o lojista gerencia produtos, pedidos,
  clientes, equipe, aparência e configurações.
- **Checkout plugável** — o grande diferencial: a loja escolhe COMO vende.

O produto vive em **nowzecom.eskalei.com.br** (landing page e institucional), com o
painel do lojista em endereço próprio (ainda fora do ar) e cada loja pública acessível por
slug ou domínio próprio do lojista.

## 2. O diferencial: checkout plugável, WhatsApp em primeiro lugar

A tese central do Nowzecom é que o pequeno e médio lojista brasileiro **já
vende pelo WhatsApp** — a plataforma se encaixa nesse fluxo em vez de forçar
um gateway de pagamento.

O checkout é uma camada plugável (`CheckoutProvider`), configurável por loja:

| Provider | Como funciona |
|---|---|
| **WhatsApp (padrão)** | O cliente monta o carrinho na loja, e ao finalizar o pedido é salvo na plataforma e uma mensagem pronta com os itens abre no `wa.me` do lojista. A negociação/pagamento acontece na conversa. |
| **Checkout externo (Yampi / Cartpanda)** | A loja redireciona o cliente para o checkout do provedor. Toda a responsabilidade de pagamento e PCI é do provedor. A integração Yampi é nativa: conecta por token e sincroniza produtos, variações e imagens automaticamente. |
| **Checkout próprio com Pix (Mercado Pago)** | Checkout transparente da própria loja com pagamento Pix via conta Mercado Pago do lojista (conectada por OAuth). A plataforma nunca processa nem guarda dados de cartão. |

**Regra de ouro do produto:** o Nowzecom nunca implementa gateway de pagamento
próprio nem toca em dados de cartão.

## 3. Para quem

- **Lojistas** (persona principal): pequenos e médios comerciantes brasileiros
  que vendem por WhatsApp/Instagram e querem uma loja profissional sem
  complexidade. Exemplo real: a **LEGEND** (mochilas personalizadas,
  finalização por WhatsApp) é o primeiro tenant e serve de loja demo — é loja
  de um cliente, não faz parte da marca da plataforma.
- **Equipes das lojas**: cada loja pode ter vários membros com permissões
  (RBAC granular) — o dono convida vendedores/gestores.
- **Clientes finais**: compram na vitrine pública, acompanham pedidos e
  recebem notificações.
- **Dono da plataforma (owner)**: administra o SaaS num painel separado
  (`apps/owner`) — visão de todas as lojas, sistema e central de ajuda.

## 4. Funcionalidades principais

### Loja pública (vitrine)
- Renderizada por **temas** (arquitetura de temas com editor próprio, estilo
  Shopify): home, página de produto, categoria, busca.
- Carrinho **client-side** (funciona sem login), com recuperação de carrinho
  abandonado por link.
- Botão flutuante de WhatsApp, newsletter, redes sociais, página "em
  construção" (modo antes do lançamento).
- Página de acompanhamento de pedido e "meus pedidos" para o cliente.
- SEO: sitemap, feeds de produto, dados estruturados.

### Catálogo (estilo Shopify)
- Produtos com **variantes** (opções/combinações), múltiplas imagens,
  preço/preço promocional, estoque por variante, controle de "vender sem
  estoque", frete/dimensões, embalagens.
- Organização: categorias, categoria Google, tags, status
  publicado/rascunho.
- Publicação por **canal de venda** (loja online, Google, Meta, Pinterest,
  TikTok) — cada produto escolhe onde aparece.
- Duplicar produto e importação por CSV.

### Vendas e operação
- **Pedidos** com linha do tempo, status e detalhe completo.
- **Clientes** com histórico.
- **Cupons de desconto**.
- **Carrinhos abandonados** com recuperação.
- **Avaliações de produto**.
- **Estoque** centralizado.
- **Notificações** ao lojista (e e-mails transacionais via Resend).

### Canais e marketing
- **Feed Google Shopping** (Merchant) por loja.
- Canais **Meta, Pinterest e TikTok** por feed de catálogo (fase 1) e apps
  OAuth oficiais (fase 2, em evolução).
- **Google Tag Manager** por loja com eventos GA4 Ecommerce completos
  (incluindo `purchase` com itens).

### Aparência e conteúdo
- **Editor de tema** com preview, biblioteca de temas, edição de código.
- Páginas institucionais, menus de navegação, redes sociais, cor primária da
  marca (`cor_primaria`, CSS var), logo e favicon.

### Análises
- Dashboard de métricas e **relatórios** por tipo (vendas, produtos etc.).

### Plataforma (SaaS)
- **Contas estilo Shopify**: um usuário pode ter N lojas, com seletor de loja,
  multi-sessão e página `/conta`.
- **Equipe/RBAC**: membros por loja com papéis e permissões granulares; log de
  atividades.
- **Billing**: assinatura Pro (R$ 49/mês) via Kiwify.
- **Central de Ajuda** pública (nowzecom.eskalei.com.br/ajuda) com gestão de artigos.
- **Domínio próprio** por loja.

## 5. Arquitetura em uma linha (contexto técnico)

Monorepo Next.js (App Router, TypeScript, Tailwind 4) derivado do
vercel/commerce; dados em **Postgres (Drizzle ORM)**, auth **Better Auth**,
imagens em **S3/MinIO**; em evolução para split de apps (api / painel / loja /
owner / worker) com o painel consumindo a **API via SDK** interno. Vitrine
renderizada por temas (Liquid). Carrinho em zustand + localStorage. Preços
sempre em BRL (pt-BR).

Isolamento entre lojas por **ACL de aplicação** (`loja_membros` + rota
`/store/[slug]`), com testes automatizados de isolamento.

## 6. Marca

- Nome: **Nowzecom**. Identidade **preto & branco**, minimalista.
- A cor primária de cada loja (`cor_primaria`, default `#111111`) é aplicada
  como CSS var na vitrine — a marca do lojista prevalece na loja dele.
- Assets em `public/brand/`.

## 7. Modelo de negócio

- SaaS por assinatura: plano **Pro R$ 49/mês** (cobrança via Kiwify, webhook +
  cron de conciliação).
- O lojista usa os próprios provedores de pagamento (Mercado Pago, Yampi,
  Cartpanda) — a plataforma não intermedia dinheiro de vendas.

## 8. Resumo de posicionamento

> "Crie sua loja profissional e venda do jeito que o Brasil já compra: pelo
> WhatsApp — ou, quando quiser escalar, plugue Pix e checkouts externos sem
> trocar de plataforma."

O Nowzecom compete em simplicidade e aderência ao fluxo real de venda do
lojista brasileiro, com a profundidade de catálogo/canais de um Shopify.
