# Design System — Nowzecom LP

**Fonte única de verdade: `app/globals.css`.** Nenhum componente define cor de botão, radius, padding de seção ou largura de container por conta própria. Mudou no global, mudou no site inteiro (mobile e desktop).

## Tokens (`@theme` em globals.css)

### Cores

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#08080f` | Fundo do site |
| `--color-bg-alt` | `#0d0b1f` | Fundo alternativo/painéis |
| `--color-primary-from` | `#6d28d9` | Início do gradiente da marca (violeta) |
| `--color-primary-to` | `#2563eb` | Fim do gradiente da marca (azul) |
| `--color-accent-blue` | `#2f6bff` | Azul de destaque (badges, eyebrows) |
| `--color-danger` | `#ef4444` | Pontos negativos (comparativo) |
| `--color-text-muted` | `#9b9bad` | Texto secundário |

### Border radius — só existem 4 níveis

| Token | Valor | Classe Tailwind | Uso |
|---|---|---|---|
| `--radius-badge` | 8px | `rounded-badge` | Badges/selos |
| `--radius-tile` | 16px | `rounded-tile` | Tiles de ícone |
| `--radius-card` | 20px | `rounded-card` | Cards em geral |
| `--radius-panel` | 28px | `rounded-panel` | Painéis grandes |
| — | 9999px | `rounded-full` | Botões (pill) e chips |

**Regra:** nunca usar `rounded-[Npx]` arbitrário. Se precisar de um novo nível, criar token.

## Layout

| Classe | O que faz |
|---|---|
| `.section` | Padding vertical padrão de toda seção: `8rem` mobile / `11rem` desktop (≥640px). Já inclui `position: relative`. |
| `.wrap` | Container padrão: `max-width: 72rem` (1152px), centralizado, padding lateral `1rem` mobile / `1.5rem` desktop. |

```tsx
<section className="section">
  <div className="wrap">…</div>
</section>
```

Exceção: o Hero tem padding próprio (`pt-40 sm:pt-52`) por causa do header fixo.

## Tipografia de seção

| Classe | O que faz |
|---|---|
| `.section-title` | H1/H2 de seção: 800, tracking -0.04em, `2.25rem` mobile / `3.75rem` desktop |
| `.section-sub` | Parágrafo de apoio: cor muted, `1rem` mobile / `1.125rem` desktop |
| `.gradient-text` | Texto com gradiente violeta→azul (usar num `<span>` dentro do título) |

## Botões

**Estrutura obrigatória: `btn` + tamanho + variante.**

```tsx
<a className="btn btn-sm btn-white">Ver planos</a>
<a className="btn btn-lg btn-primary">Começar agora</a>
```

### Tamanhos

| Classe | Padding | Fonte | Uso típico |
|---|---|---|---|
| `.btn-sm` | 0.5rem × 1.25rem | 14px | Header, cards |
| `.btn-md` | 0.875rem × 1.75rem | 14px | Seções, pricing |
| `.btn-lg` | 1rem × 2.25rem | 16px | Hero (CTAs principais) |

### Variantes

| Classe | Visual | Onde usar |
|---|---|---|
| `.btn-primary` | Azul glossy | CTA principal sobre fundo escuro |
| `.btn-brand` | Gradiente violeta→índigo→azul | CTA alternativo da marca |
| `.btn-ghost` | Vidro escuro com borda | CTA secundário sobre fundo escuro |
| `.btn-white` | Branco, texto violeta | CTA sobre superfícies `surface-brand`/`card-brand` |
| `.btn-glass` | Vidro branco translúcido | Botão secundário sobre superfícies da marca |

**Regra:** mudar a cor de um botão = editar a variante em `globals.css`. Nunca estilizar botão inline no componente.

## Superfícies

| Classe | Visual | Onde usar |
|---|---|---|
| `.surface-brand` | Gradiente violeta→índigo→azul + brilho interno + sombra violeta (sem radius próprio) | Header, menu mobile |
| `.card-brand` | Mesmo gradiente, com `radius-card` | Card CTA de nichos, plano destacado |
| `.card-accent` | Gradiente azul, com `radius-card` | Banner "parceiro" do footer |
| `.card-lux` | Card escuro com borda-gradiente que acende no hover | Cards de conteúdo (features, nichos, planos) |
| `.glass` | Vidro escuro sutil | Superfícies leves |
| `.ghost-panel` | Painel fantasma com `radius-panel` | Comparativo |
| `.icon-tile` | Tile glossy 3D com `radius-tile` | Ícones ilustrativos |

## Badge

```tsx
<Badge>Texto</Badge>          // componente (preferido)
<span className="badge">…</span>  // equivalente direto
```

## Conteúdo

Todo texto vive em `data/content.ts` — componentes nunca têm texto hardcoded. Links de navegação usam `nav.links`, `nav.ctaHref`, `nav.loginHref` (formato `/#ancora` para funcionar de qualquer página).

## Checklist para nova seção/página

1. `<section className="section">` + `<div className="wrap">`
2. Título com `.section-title`, apoio com `.section-sub`, badge com `<Badge>`
3. Botões sempre `btn + tamanho + variante`
4. Cards com `.card-lux` / `.card-brand` — nunca radius/sombra inline
5. Textos em `data/content.ts`
6. Animações de entrada com `<Reveal>`
