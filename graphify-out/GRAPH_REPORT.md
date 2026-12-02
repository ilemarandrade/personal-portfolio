# Graph Report - frontend  (2026-12-01)

## Corpus Check
- 58 files · ~17,128 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .ico 1)

## Summary
- 285 nodes · 505 edges · 18 communities (13 shown, 5 thin omitted)
- Extraction: 96% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.9)
- Token cost: 108,043 input · 0 output

## Graph Freshness
- Built from commit: `9185b987`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Package Dependencies
- Project Conventions (CLAUDE.md)
- useTranslation.ts
- useTranslation
- [name].tsx
- react
- TypeScript Config
- _app.tsx
- Separar "labs" del portfolio: chef personal como micro app
- Review Focus
- Prompts para Claude Design: rebrand neubrutalista del portafolio
- ESLint Config
- Next.js Config
- Carousel Library
- Rebrand neubrutalista: prompts para Claude Design → implementación en Claude Code
- Prompts Claude Design (rebrand neubrutalista) Implementation Plan

## God Nodes (most connected - your core abstractions)
1. `useTranslation()` - 32 edges
2. `compilerOptions` - 17 edges
3. `react` - 14 edges
4. `buttonClass()` - 14 edges
5. `MainLayout()` - 14 edges
6. `next` - 12 edges
7. `Header()` - 10 edges
8. `Separar "labs" del portfolio: chef personal como micro app` - 10 edges
9. `Portfolio Personal (CLAUDE.md guide)` - 10 edges
10. `Svg()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Task 5: Añadir el chef como proyecto en el portfolio` --references--> `IProject`  [INFERRED]
  docs/superpowers/plans/2026-12-01-chef-microapp-split.md → src/constants/myProjects.ts
- `1. Portfolio (este repo): eliminar labs` --references--> `IProject`  [INFERRED]
  docs/superpowers/specs/2026-12-01-chef-microapp-split-design.md → src/constants/myProjects.ts
- `Task 2: Mover la UI del chef al repo nuevo` --references--> `useTranslation()`  [INFERRED]
  docs/superpowers/plans/2026-12-01-chef-microapp-split.md → src/hooks/useTranslation.ts
- `Restricciones` --references--> `useTranslation()`  [INFERRED]
  docs/superpowers/specs/2026-12-01-chef-microapp-split-design.md → src/hooks/useTranslation.ts
- `Review Focus` --references--> `t()`  [INFERRED]
  docs/superpowers/plans/2026-12-01-chef-microapp-split.md → src/hooks/useTranslation.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Projects data flow from myProjects** — claude_myprojects, claude_works_index_page, claude_works_name_ssg, claude_lastproject, claude_project_images, claude_project_description_markdown [EXTRACTED 1.00]
- **i18n system** — claude_usetranslation, claude_translation_files, claude_html_translations, claude_nextjs_pages_router, claude_menuitems [INFERRED 0.85]

## Communities (18 total, 5 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.07
Nodes (37): dependencies, eslint@^8.57.0, eslint-config-next@^15.3.3, framer-motion@^12.23.26, postcss@^8.5.34, react-dom@18.2.0, react-hook-form@^7.42.1, react-markdown@^10.1.0 (+29 more)

### Community 1 - "Project Conventions (CLAUDE.md)"
Cohesion: 0.06
Nodes (28): _app.tsx (MUI theme + scroll-to-top on route change), BoxMain card (rgb(51,54,57), orange hover, 24px radius), DeviceFrame, Framer Motion v12, lastProject = myProjects[0] shown on home, MainLayout (title, bigTitle), menuItems (nav, label is i18n key), MUI v5 + Emotion (+20 more)

### Community 2 - "useTranslation.ts"
Cohesion: 0.11
Nodes (13): next@^15.3.3, next, SOCIALS, LANGUAGES, Props, applyTheme(), ThemeToggle(), onKeyDown() (+5 more)

### Community 3 - "useTranslation"
Cohesion: 0.12
Nodes (24): Task 1: Crear el repo nuevo con la base del design system, Button(), buttonClass(), ButtonVariant, variants, Footer(), Header(), LanguageSwitch() (+16 more)

### Community 4 - "[name].tsx"
Cohesion: 0.12
Nodes (22): DeviceFrame(), Props, sizes, Variant, ProjectCard(), ScrollToTop(), chipClass, TagList() (+14 more)

### Community 5 - "react"
Cohesion: 0.14
Nodes (17): react@18.2.0, react, ArrowUpIcon(), CameraIcon(), CloseIcon(), ImageIcon(), MenuIcon(), MonitorIcon() (+9 more)

### Community 6 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx (+11 more)

### Community 7 - "_app.tsx"
Cohesion: 0.33
Nodes (3): body, display, mono

### Community 8 - "Separar "labs" del portfolio: chef personal como micro app"
Cohesion: 0.14
Nodes (13): 1. Portfolio (este repo): eliminar labs, 2. Repo nuevo: `chef-personal` (nombre a confirmar), Ajuste posterior (decisión de Ilemar), Decisiones tomadas por mí (a revisar), Diseño, Enfoques considerados, Intención y por qué, No objetivos / anti-objetivos (+5 more)

### Community 9 - "Review Focus"
Cohesion: 0.18
Nodes (10): Global Constraints, Review Focus, Separar chef personal del portfolio — Implementation Plan, Task 2: Mover la UI del chef al repo nuevo, Task 3: Documentación del design system y CLAUDE.md del repo nuevo, Task 4: Publicar repo y desplegar en el subdominio, Task 5: Añadir el chef como proyecto en el portfolio, Task 6: Eliminar labs del portfolio (+2 more)

### Community 10 - "Prompts para Claude Design: rebrand neubrutalista del portafolio"
Cohesion: 0.20
Nodes (9): Anti-objetivos, Approaches, Decisiones propias (corregibles), Diseño, Intención, No-objetivos, Objetivos, Prompts para Claude Design: rebrand neubrutalista del portafolio (+1 more)

### Community 15 - "Rebrand neubrutalista: prompts para Claude Design → implementación en Claude Code"
Cohesion: 0.29
Nodes (6): 0. Cómo usar (paso a paso), 1. Auditoría, 2. Design system neubrutalista, 3. Aplicación a pantallas, 4. Implementación en Claude Code, Rebrand neubrutalista: prompts para Claude Design → implementación en Claude Code

### Community 16 - "Prompts Claude Design (rebrand neubrutalista) Implementation Plan"
Cohesion: 0.40
Nodes (4): Global Constraints, Prompts Claude Design (rebrand neubrutalista) Implementation Plan, Review Focus, Task 1: Documento de prompts

## Ambiguous Edges - Review These
- `Theme design tokens (dark #111111, orange primary, DM Sans)` → `next/font Inter optimization`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **17 isolated node(s):** `next/core-web-vitals`, `production`, `personal`, `certification`, `technical_test` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 118 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useTranslation()` connect `useTranslation` to `useTranslation.ts`, `[name].tsx`, `react`, `Separar "labs" del portfolio: chef personal como micro app`, `Review Focus`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useTranslation()` (e.g. with `Task 1: Crear el repo nuevo con la base del design system` and `Task 2: Mover la UI del chef al repo nuevo`) actually correct?**
  _`useTranslation()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `next/core-web-vitals`, `production`, `personal` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07254623044096728 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Package Dependencies`, `useTranslation.ts`, `useTranslation`, `[name].tsx`, `_app.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `Project Conventions (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Theme design tokens (dark #111111, orange primary, DM Sans)` and `next/font Inter optimization`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._