# Design System — Nowzecom LP

**Fonte única de verdade: `app/globals.css`.** Nenhum componente define cor de botão, radius, padding de seção ou largura de container por conta própria. Mudou no global, mudou no site inteiro (mobile e desktop).

Creme, tinta e laranja. Sem gradiente e sem sombra — **a borda é o elemento estrutural**.

## As quatro regras que governam o resto

Toda decisão abaixo deriva daqui. Se uma escolha nova contraria uma destas linhas, a escolha está errada — não a regra.

1. **`#FF6B2C` nunca é texto sobre fundo claro.** Sobre o creme dá 2,64:1 — reprova em qualquer nível. Sobre a tinta preta sobe para 6,62:1 e pode liderar; por isso o CTA laranja só vive sobre superfície escura.
2. **Texto sobre laranja é tinta, nunca branco.** Tinta/laranja: 6,62:1. Branco/laranja: 2,84:1.
3. **A ação primária é tinta.** A laranja é acento — sublinhado, selo, pulso, um CTA sobre preto. Aparece pouco de propósito.
4. **Sem gradiente, sem sombra.** Hierarquia sai de borda, superfície e peso tipográfico. `.glow` existe só como nome herdado e não faz nada.

## Tokens (`@theme` em globals.css)

### Cores

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#FAF6F2` | Fundo base de toda página |
| `--color-surface` / `--color-bg-alt` | `#FFFFFF` | Card, faixa alternada, campo |
| `--color-ink` | `#14110F` | Texto e ação primária — mesmo preto do logo |
| `--color-accent` | `#FF6B2C` | Acento. Nunca texto no claro |
| `--color-text-muted` | `#5A5450` | Texto secundário (cinza quente, não neutro) |
| `--color-faint` | `#8A817B` | Metadado e legenda. Só acima de 14px |
| `--color-border` | `#E8E0D8` | Todo filete e contorno |
| `--color-danger` | `#DC2626` | Ponto negativo do comparativo |

**Onde a laranja pode encostar — cinco lugares, e só esses:** `.badge-accent`, `.accent-underline`, `.btn-accent` sobre superfície escura, anel de foco, e o pulso das animações.

### Contraste verificado (WCAG 2.1)

| Par | Razão | Veredito |
|---|---|---|
| Tinta / creme | 17,49:1 | AAA |
| Branco / tinta | 18,80:1 | AAA |
| Muted / creme | 6,93:1 | AAA |
| Tinta / laranja | 6,62:1 | AA |
| Laranja / tinta | 6,62:1 | AA |
| Danger / creme | 4,49:1 | AA grande |
| Faint / creme | 3,55:1 | AA grande |
| Branco / laranja | 2,84:1 | **reprova** |
| Laranja / creme | 2,64:1 | **reprova** |

> O comentário no topo de `globals.css` anota tinta-sobre-laranja como 7,39:1 e cita `#0A0A0A`. O token real é `#14110F` e o par mede 6,62:1. A conclusão não muda (passa em AA), mas o número no comentário está errado.

### Border radius — só existem 4 níveis

| Token | Valor | Classe Tailwind | Uso |
|---|---|---|---|
| `--radius-control` | 8px | `rounded-control` | Botão, campo, selo |
| `--radius-tile` | 12px | `rounded-tile` | Tile de ícone |
| `--radius-card` | 12px | `rounded-card` | Card e superfície |
| `--radius-panel` | 16px | `rounded-panel` | Painel grande |

`--radius-badge` é alias de `--radius-control`, mantido para chamadas antigas.

**Regra:** nunca usar `rounded-[Npx]`, `rounded-2xl` ou `rounded-full` avulso. Nada é pill — o círculo só aparece nos anéis de animação.

## Layout

| Classe | O que faz |
|---|---|
| `.section` | Padding vertical: `3.5rem` (56px) mobile / `6rem` (96px) ≥640px. Já inclui `position: relative`. |
| `.wrap` | Container `max-width: 1120px`, centralizado, padding lateral `1.5rem`. |
| `.section-alt` | Faixa branca com filete acima e abaixo — ritmo sem usar cor. |
| `.dot-grid` | Textura de pontos a 5,5% de tinta, grade de 30px. Aplicada no `body`. |
| `.bottom-blur` | Véu de 110px com blur de 7px fixo na base da viewport. |
| `.fade-bottom` | Máscara que desvanece a base de um bloco a partir de 72%. |

```tsx
<section className="section">
  <div className="wrap">…</div>
</section>
```

Exceção: o Hero tem padding próprio por causa do header fixo: barra branca de 72px (68px no celular) com uma faixa laranja de 38px em cima, que sai ao rolar. O próprio `Header` devolve os 38px da faixa à página. Nas páginas internas, a primeira seção leva `.section-topo` (104px no celular, 128px no computador): `pt-*` não funciona ali, porque `.section` vence os utilitários.

No Hero, o montador da loja só existe com duas colunas (1100px ou mais), porque os controles precisam ficar ao lado da prévia. Abaixo disso entra `FilaDeLojas`: seis aparelhos passando em laço, com as lojas de `lojas`, em `data/montador.ts`.

## Tipografia

Uma família só — **Geist**, carregada da pasta `fonts/` por `next/font/local` em `--font-geist`. O que separa os níveis é peso e tracking, não fonte. Quanto maior o texto, mais apertado o tracking.

| Nível | Tamanho | Peso | Tracking |
|---|---|---|---|
| H1 do hero | 32 → 46px | 800 | −0.035em |
| `.section-title` | 28 → 36px | 600 | −0.025em, line-height 1.1 |
| `.section-sub` | 17px | 400 | muted, line-height 1.65 |
| `.section-title--invert` | igual | igual | Mesmo título sobre bloco escuro — só troca a cor para branco |
| `body` | 16px | 400 | 0 |
| Secundário | 14px | 400 | muted |
| `.badge` | 12px | 500 | +0.06em, uppercase |

| Classe | Efeito |
|---|---|
| `.heading-tight` | tracking −0.03em avulso |
| `.accent-underline` | Tarja laranja a 35% atrás da linha de base — o jeito seguro da laranja tocar um título |
| `.gradient-text` | Nome herdado do sistema escuro. Hoje só aplica a tinta. Não há gradiente |

## Botões

**Estrutura obrigatória: `btn` + tamanho + variante.**

```tsx
<a className="btn btn-sm btn-accent">Começar agora</a>
<a className="btn btn-lg btn-primary">Falar com a gente</a>
```

### Tamanhos

| Classe | Altura | Fonte | Uso |
|---|---|---|---|
| `.btn-sm` | 40px | 14px | Header, dentro de card |
| `.btn-md` | 44px | 15px | Seções, planos |
| `.btn-lg` | 48px | 15px | Hero e CTA principal |

### Variantes

| Classe | Visual | Onde usar |
|---|---|---|
| `.btn-primary` | Tinta, texto branco | Ação primária em fundo claro |
| `.btn-accent` | Laranja, texto tinta | **Só sobre superfície escura** — CTA final |
| `.btn-ghost` | Transparente com borda | Ação secundária |
| `.btn-link` | Só texto, sem padding lateral | Terciária, geralmente com seta |
| `.btn-white` | Branco, texto tinta | Sobre bloco escuro |
| `.btn-glass` | Branco a 12% com borda a 25% | Secundária sobre bloco escuro |
| `.btn-brand` · `.btn-blue` | Idênticos a `.btn-primary` | Aliases herdados — não usar em código novo |

**Regra:** mudar a cor de um botão = editar a variante em `globals.css`. Nunca estilizar botão inline no componente.

## Superfícies

O grid de recursos alterna card claro e card escuro. As ilustrações dentro do card escuro se invertem sozinhas por CSS — não existe uma versão clara e outra escura de cada uma.

| Classe | Visual | Onde usar |
|---|---|---|
| `.card-lux` | Card branco com filete; borda escurece para tinta a 35% no hover | Cards de conteúdo |
| `.card-featured` | Borda de 2px em tinta | Plano em destaque |
| `.card-dark` | Fundo tinta; tile vira vidro, filetes viram branco translúcido | Alternância do grid de recursos |
| `.card-accent` | Laranja com texto tinta | Um por página, no máximo |
| `.ghost-panel` | Painel branco, raio 16px | Comparativo |
| `.glass` | Superfície branca com filete | Superfícies leves |
| `.surface-dark` | Bloco escuro de largura total | CTA final |
| `.surface-brand` · `.card-brand` | Tinta com texto branco, com raio de card | Blocos de marca |
| `.card-dots` | Textura de pontos em branco a 8,5%, dentro do card escuro | Card escuro |
| `.icon-tile` | Tile 12px em tinta com ícone branco; vira vidro dentro de `.card-dark` | Ícones ilustrativos |
| `.glow` | `box-shadow: none` | Herdado. Não faz nada |

## Badge

```tsx
<Badge>Texto</Badge>                    // componente (preferido)
<span className="badge">Texto</span>    // equivalente direto
<span className="badge badge-accent">…  // laranja + texto tinta
```

## Movimento — o ciclo de 5s

Quase toda animação da página compartilha o mesmo compasso de 5 segundos: uma luz corre pela linha, atinge o nó, e no impacto a marca pisca laranja. É por isso que o conjunto parece intencional em vez de ruído.

| Classe | Ciclo | O que faz |
|---|---|---|
| `.line-light-l` · `-r` | 5s | Facho laranja de 26% de largura correndo pelo trilho |
| `.journey-light` | 5s | Mesmo facho atravessando a jornada inteira |
| `.logo-swap-coral` | 5s | Versão coral do logo aparece por cima no impacto |
| `.node-flare` · `.node-ring` | 5s | Clarão e anel acendendo no nó central |
| `.pulse-tile` · `.blink-accent` | 5s | Tile e ícone acendendo em laranja no impacto |
| `.channel-tile--1/2/3` | 5s | Três canais acendendo em 21%, 42% e 62% — conforme a luz cruza cada um |
| `.svg-pulse` · `.orbit-hit` | 5s | Mesmo pulso via `drop-shadow`, para formas em SVG |
| `.halo-ring` | 4,5s | Anéis concêntricos, atrasos de 1,5s e 3s |
| `.logo-float` · `.float-a/-b` | 4–6s | Flutuação contínua — é movimento, não brilho |
| `.marquee-a/-b/-c` | 64/44/96s | Esteiras de logos em velocidades diferentes |

**Cuidado:** `animation` é shorthand. Um elemento com `.pulse-tile` **e** `.float-a` perderia uma das duas — por isso existe a regra combinada `.pulse-tile.float-a`, declarada depois das duas. Vale a mesma cautela para qualquer par novo.

`prefers-reduced-motion` zera tudo: animações e transições caem para 0,01ms e o scroll suave é desligado.

Neutralizados de propósito na virada para o claro (`display: none` ou `animation: none`): `.light-arc`, `.sparkle`, `.breathe-glow`, `.beam-left`, `.beam-right`, `.node-ripple`, `.lupa-beam`, `.flicker`, `.node-glow`, `.node-logo`, `.stage-hit--*`.

## Marca (`public/brand/`)

Ícone com raio de 138 sobre 512 (27%), três pontos de janela onde só o primeiro é laranja, e o glifo `>` em traço grosso com pontas arredondadas. O wordmark é **Sora ExtraBold** com tracking negativo — a única aparição de Sora no projeto, e ela vive dentro do SVG, não como fonte carregada.

| Arquivo | Quando usar |
|---|---|
| `nowzecom-lockup-tinta.svg` | Header — ícone laranja e wordmark em tinta sobre a barra branca |
| `nowzecom-lockup-light.svg` | Rodapé — wordmark claro sobre fundo escuro |
| `nowzecom-lockup.svg` | Fundo claro, wordmark em tinta |
| `nowzecom-lockup-coral.svg` | Frame do pisca laranja, sobreposto ao lockup normal |
| `nowzecom-lockup-negativo.svg` | Fundo escuro, sem a caixa do ícone |
| `nowzecom-lockup-vertical.svg` | Espaços estreitos e quadrados |
| `nowzecom-icon.svg` | Favicon, avatar, ícone isolado |

## Conteúdo

Todo texto vive em `data/content.ts` — componentes nunca têm texto hardcoded. Links de navegação usam `nav.links`, `nav.ctaHref`, `nav.loginHref` (formato `/#ancora` para funcionar de qualquer página).

## Checklist para nova seção/página

1. Estrutura é `<section className="section">` com `<div className="wrap">` dentro.
2. Título usa `.section-title`, apoio usa `.section-sub`, eyebrow usa `<Badge>`.
3. Botão tem as três classes: `btn` + tamanho + variante. Nenhuma cor inline.
4. Nenhum `rounded-[Npx]`, `rounded-2xl` ou `rounded-full` solto — o raio vem de token.
5. Nenhuma sombra e nenhum gradiente novos.
6. Laranja não virou cor de texto sobre fundo claro.
7. Todo texto está em `data/content.ts`.
8. Entrada animada usa `<Reveal>`.
9. Animação nova entra no compasso de 5s, ou tem um motivo escrito para não entrar.
