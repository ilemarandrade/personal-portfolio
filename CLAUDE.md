# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Portfolio Personal

## Stack

- **Framework**: Next.js 15 (Pages Router, i18n nativo de Next configurado en `next.config.js`: locales `en` (default) y `es`)
- **Lenguaje**: TypeScript (strict mode)
- **UI**: Tailwind CSS v4 (sin MUI ni Emotion), tokens como variables CSS por tema en `src/styles/globals.css`
- **Animaciones**: Framer Motion v12 (variantes centralizadas en `src/constants/animation.ts`)
- **Otros**: `react-markdown` (descripciones de proyectos)
- **Package manager**: pnpm — **Node**: 24.x — **Deploy**: Vercel

## Comandos

```bash
pnpm dev       # servidor de desarrollo (http://localhost:3000)
pnpm build     # build de producción (también hace el type-check)
pnpm lint      # ESLint (next/core-web-vitals)
```

No hay suite de tests; la verificación es `pnpm build` + `pnpm lint`.

## Arquitectura

- `src/pages/` — rutas. Todas las páginas envuelven su contenido en `MainLayout` (`src/layout/MainLayout.tsx`: header, `main` con `max-w-page` y footer) con `title`; el título grande va con `PageHero`. `_app.tsx` carga fuentes, `MotionConfig` y hace scroll al top en cada cambio de ruta. El chef personal ya no vive aquí: es la micro app `chef-personal` (repo y subdominio propios) y se muestra como proyecto en `myProjects.ts`.
- `src/constants/` — todo el contenido del sitio es estático y vive aquí (proyectos, galería, menú, traducciones). No hay backend.
- `src/components/` — un folder por componente con barrel `index.ts`. Estilos con clases de Tailwind en el mismo TSX; las variantes se resuelven con un `Record` (ver `Button`). Sin variantes `dark:`: el tema cambia las variables, no las clases.
- Path alias `@/*` → `./src/*`. Usar siempre el alias.

### Proyectos (flujo de datos)

`src/constants/myProjects.ts` es la fuente única de los proyectos (`IProject[]`):

- `/works` (`pages/works/index.tsx`) agrupa por `category` (`ProjectCategory`: production, personal, technical_test, certification) según `CATEGORY_ORDER`.
- `/works/[name]` se genera estáticamente con `getStaticPaths`/`getStaticProps` a partir del `slug`. `link` debe ser `/works/<slug>`.
- `lastProject` = `myProjects[0]` se muestra en la home; para destacar un proyecto nuevo, ponerlo primero.
- Imágenes: `previews` (`mobile`/`tablet`, renderizadas con `DeviceFrame`) y `fullPage` (`mobile`/`desktop`, abiertas en lightbox) son rutas string a `public/images/projects/<slug>/...`.
- `description`: array de claves i18n (o texto). Si `isMarkdown: true`, solo se usa `description[0]` y se renderiza con `ReactMarkdown(t(key))`.

### i18n

- Hook propio `useTranslation` (`src/hooks/useTranslation.ts`) sobre el `locale` de `next/router`; expone `t(key)` con notación de punto (`"about_me.first_paragraph"`), además de `language` y `changeTo`. Devuelve `""` si la clave no existe.
- Siempre agregar la clave en **ambos** `src/constants/traductions/en.ts` y `es.ts`.
- Textos con HTML se renderizan con `dangerouslySetInnerHTML={{ __html: t("key") }}`.

### Animaciones

Nunca escribir variantes de Framer Motion inline: añadirlas al objeto `animation` en `src/constants/animation.ts` (duraciones 0.09/0.16/0.28 s, ease out) y referenciar `animation.*`. `_app.tsx` envuelve todo en `MotionConfig reducedMotion="user"`.

## Tema / Design tokens (neubrutalismo)

- Design system "Ilemar Brutal": bordes 3px, sombras duras sin blur (`shadow-hard-*`), radio 0, colores planos por rol (`bg-primary text-on-primary`, `bg-surface text-ink`, `text-fg`). El naranja nunca lleva texto blanco.
- Tema claro **Brasa** y oscuro **Carbón** (`data-theme` en `<html>`, sin atributo sigue `prefers-color-scheme`); `ThemeToggle` guarda en `localStorage` y `_document` lo aplica antes del primer pintado.
- `@theme` resetea colores, sombras, radios y fuentes de Tailwind: solo existen los roles del sistema. No usar valores arbitrarios de color/sombra; si falta un rol, añadirlo en `globals.css`.
- Design system en Claude: https://claude.ai/artifact/GBPM2Q1fFovQQGcNXig6Yg (canvas de diseño: https://claude.ai/artifact/MZyR89W4BmVVQqmrxdbomd).
- Los tokens y componentes base se replican en el repo `chef-personal` (misma estética, Vite + React): al cambiar un token aquí, replicarlo allá.
- Fuentes por `next/font` (Bricolage Grotesque display, Space Grotesk texto, JetBrains Mono etiquetas) en `_app.tsx`.
- Contenido con texto nunca con altura fija; responsive con variantes (`sm:`, `md:`, `lg:`).

## Páginas nuevas

Crear el archivo en `src/pages/`, añadirlo a `src/constants/menuItems.ts` si va en el nav (`label` es clave i18n), y agregar traducciones en ambos idiomas.

## Commits

Conventional Commits + gitmoji: `tipo: :emoji: descripción corta` (e.g. `feat: :sparkles: ...`, `fix: :bug: ...`, `style: :lipstick: ...`, `build: :arrow_up: ...`).

## Reglas de trabajo

- No agregar comentarios salvo que el "por qué" no sea obvio
- No abstracciones prematuras; no manejo de errores para escenarios imposibles

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Trabajo nocturno (Claude en la nube)

Un agente programado (repo `ilemarandrade/claude-ops`) implementa de noche los issues con `claude:ready`, cada uno en su rama `<type>/<issue>-<slug>` y con un PR que lo cierra. Nunca hace merge ni push a `main`.

- Verificación antes de abrir el PR: `pnpm lint` y `pnpm build`.
- En la nube no existe `graphify`: si el comando no está disponible, trabajar sin él (los hooks de `.claude/settings.json` apuntan a una ruta local de Windows y fallan sin bloquear).
