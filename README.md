# Portfólio — Ariel França

Site pessoal, desenvolvedor full stack (Java · Spring · Node · React).

- **Produção:** https://ariel-dev.francetech.com.br
- **Idioma:** português (BR)
- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4

Portfólio com WebGL flow shader, retrato com morph magnético, Lenis smooth scroll e design system preto e branco. Conteúdo (bio, experiências, projetos, contato) centralizado em [`src/content/profile.ts`](src/content/profile.ts). Inventário de textos: [`docs/conteudo-portfolio.md`](docs/conteudo-portfolio.md).

## Recursos

- **Next.js 16+** com App Router
- **TypeScript** (modo strict)
- **Tailwind CSS v4** com theming por tokens
- **Dark mode** via `next-themes` (classe) com revelação por view-transition
- **Motion** via `motion/react` com suporte a `prefers-reduced-motion`
- **WebGL Flow Shader** — fade circular aspect-correct no fragment, sync com o tema
- **Lenis Smooth Scroll** com integração a âncoras
- **Portrait Morph** — troca de imagem no hover com follow magnético do cursor
- **Polaroid Strip, Skills, Stack, Experience, Education** — seções da rota `/about`
- **Projects Grid** — cards com lift no hover e zoom na imagem
- **Contact Card** — copiar e-mail em um clique, CTAs sociais, shader embutido
- **Nav em pílula** — indicador ativo com spring, toggle de tema hydration-safe
- **Site Frame** — trilhos fixos top/left/right com cantos internos arredondados
- **SEO** — metadata, Open Graph, Twitter cards, sitemap, robots
- **Acessibilidade** — skip link, focus rings, ARIA, guards de reduced-motion
- **Edge-compatible** — sem APIs exclusivas de Node

## Seções

- **Nav** — pílula fixa com indicador ativo e toggle de tema
- **Hero** — backdrop WebGL, headline em duas linhas, retrato morph, CTAs
- **Projects** — grade de cards com hover lift, zoom e links externos
- **About** — polaroids, skills, chips Matter.js, experiência expansível, formação
- **Contact Card** — shader, copiar e-mail, LinkedIn e GitHub
- **Page Backdrop** — flow shader em todo o site, atenuado no mobile
- **Skip-to-Content** — entrada por teclado

## Começar

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando                             | Descrição                   |
| ----------------------------------- | --------------------------- |
| `pnpm dev`                          | Servidor de desenvolvimento |
| `pnpm build`                        | Build de produção           |
| `pnpm start`                        | Servidor de produção        |
| `pnpm lint` / `pnpm lint:fix`       | ESLint                      |
| `pnpm format` / `pnpm format:check` | Prettier                    |
| `pnpm typecheck`                    | TypeScript (`tsc --noEmit`) |

## Rotas

| Rota        | Conteúdo                                   |
| ----------- | ------------------------------------------ |
| `/`         | Hero, projetos (destaque) e contato        |
| `/projects` | Todos os projetos                          |
| `/about`    | Bio, experiência, formação, skills e stack |

## Estrutura

```
src/
├── app/                 # Rotas App Router + SEO (metadata, sitemap, robots)
├── components/
│   ├── about/           # Experiência, formação, skills, stack, polaroids
│   ├── contact/         # Card e botão de e-mail
│   ├── hero/            # Hero + retrato
│   ├── layout/          # Nav, backdrop, providers
│   ├── projects/        # Grade de projetos
│   ├── shaders/         # WebGL flow shader (OGL)
│   └── ui/              # DottedPattern, motion primitives
├── content/
│   └── profile.ts       # Fonte de verdade do conteúdo
├── lib/
│   ├── metadata.ts      # SEO / Open Graph
│   ├── config.ts        # Feature flags (ex.: smooth scroll)
│   └── motion.tsx
└── types/
    └── css.d.ts         # Declaração para imports de CSS
public/
├── profile.jpeg         # Foto do hero
├── og-image.png         # Open Graph (1200×630)
├── linkedin-banner.png
├── projects/            # Placeholders dos cards (SVG)
├── linkedin.svg / github.svg
└── site.webmanifest
docs/
└── conteudo-portfolio.md
```

## Como editar o conteúdo

1. Abra [`src/content/profile.ts`](src/content/profile.ts) — identidade, `siteCopy`, experiências, formação, skills, stack e projetos.
2. SEO e URL: `profile.siteUrl` + [`src/lib/metadata.ts`](src/lib/metadata.ts).
3. Foto do hero: `public/profile.jpeg` (e `portrait` em `profile.ts`). Sem segunda foto, o morph usa a mesma imagem no hover.
4. Polaroids: preencha `polaroidImages[].src`; vazio = `DottedPattern`.
5. Projetos: array `projects` + imagens em `public/projects/` (hoje SVGs placeholder).
6. Ícones de marca: `src/app/icon.svg`, `apple-icon.svg`, `public/og-image.png`.

### Ajustar o shader

O flow shader ([`src/components/shaders/shader-flow.tsx`](src/components/shaders/shader-flow.tsx)) alimenta o backdrop da página e o card de contato. Props principais:

- `colorLowA`, `colorHighA` — stops da paleta em RGB linear
- `flowSpeed` — vetor `[x, y]` do fluxo
- `iterations` — iterações de domain-warp (até 24)
- `scale` / `brightness` — escala e multiplicador de saída
- `fadeCx`, `fadeCy`, `fadeRx`, `fadeRy` — centro e raios do fade circular (lê `--background` do CSS; mudanças de tema via `MutationObserver` no `<html>`)

Comportamento:

- DPR limitado a `min(devicePixelRatio, 1.25)`
- Tamanho via `ResizeObserver` no host
- Pausa com `IntersectionObserver` (offscreen) e `visibilitychange`
- Precisão `highp`; um único draw opaco (sem máscaras CSS)

### Nova rota

```tsx
// src/app/contato/page.tsx
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Contato",
  description: "Entre em contato.",
  path: "/contato",
});

export default function ContatoPage() {
  return <main id="main-content">...</main>;
}
```

## Design system

### Cores

- `--background` / `--foreground` — fundo e texto
- `--muted` / `--muted-foreground` — superfícies e texto secundário
- `--border` — trilhos e divisores
- `--ring` — anéis de foco
- `--frame` — cor do frame (igual a `--background`)

Paleta estrita preto e branco — sem accents semânticos.

### Tipografia

- **Sans:** Geist Sans
- **Mono:** Geist Mono
- **Serif:** Fraunces (headlines de display)

### Convenções de layout

- Headlines: no máximo duas linhas
- Site frame: trilhos top + left + right com cantos superiores (desktop; oculto abaixo de 850px)
- Cards de projeto: uma sombra em repouso + uma no hover, com lift `translate-y`
- Evitar `backdrop-blur` (exceto o fade colapsado da experiência)
- `cursor: pointer` em nav e CTAs clicáveis

## Acessibilidade

- Skip-to-content
- Focus rings visíveis
- ARIA em toggles, sociais e botão de contato
- Guards de `prefers-reduced-motion` na view-transition do tema
- Shaders pausam offscreen e com a aba oculta
- Um `<h1>` por página
- Contraste alinhado a WCAG 2.1 AA nos dois temas

## Performance

- Cleanup do contexto WebGL no unmount (`WEBGL_lose_context`)
- Shader montado uma vez; uniforms via refs
- Pausa offscreen / aba oculta
- DPR limitado em displays retina
- Fade do backdrop no fragment (draw único)
- Matter.js importado dinamicamente na stack
- Lenis em um único loop `rAF`
- Runtime compatível com edge

## Contato

- E-mail: france.dev@outlook.com
- LinkedIn: [linkedin.com/in/arielvinis](https://linkedin.com/in/arielvinis)
- GitHub: [github.com/ArielVinis](https://github.com/ArielVinis)

## Notas

- Alias de path: `@/` → `src/`
- Conteúdo não fica mais espalhado nos componentes — edite `src/content/profile.ts`
- Placeholders de projeto são SVGs locais; troque por screenshots reais quando tiver
