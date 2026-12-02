# Graph Report - frontend  (2026-11-30)

## Corpus Check
- 75 files · ~18,007 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .ico 1)

## Summary
- 318 nodes · 635 edges · 18 communities (13 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 108,043 input · 0 output

## Graph Freshness
- Built from commit: `0958b8e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Package Dependencies
- Project Conventions (CLAUDE.md)
- react
- useTranslation
- [name].tsx
- chef.tsx
- TypeScript Config
- _app.tsx
- i18n Translations
- LabTemplate.tsx
- Prompts para Claude Design: rebrand neubrutalista del portafolio
- ESLint Config
- Next.js Config
- Carousel Library
- Rebrand neubrutalista: prompts para Claude Design → implementación en Claude Code
- Prompts Claude Design (rebrand neubrutalista) Implementation Plan

## God Nodes (most connected - your core abstractions)
1. `useTranslation()` - 39 edges
2. `react` - 20 edges
3. `buttonClass()` - 17 edges
4. `MainLayout()` - 17 edges
5. `Chef()` - 17 edges
6. `compilerOptions` - 17 edges
7. `Panel()` - 15 edges
8. `TagList()` - 15 edges
9. `next` - 14 edges
10. `Header()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `next/font Inter optimization` --conceptually_related_to--> `Theme design tokens (dark #111111, orange primary, DM Sans)`  [AMBIGUOUS]
  README.md → CLAUDE.md
- `Deploy on Vercel` --semantically_similar_to--> `Vercel deployment`  [INFERRED] [semantically similar]
  README.md → CLAUDE.md
- `Header()` --calls--> `buttonClass()`  [EXTRACTED]
  src/components/Header/Header.tsx → src/components/Button/Button.tsx
- `LabTemplate()` --calls--> `buttonClass()`  [EXTRACTED]
  src/components/LabTemplate/LabTemplate.tsx → src/components/Button/Button.tsx
- `TechCarousel()` --calls--> `Button()`  [EXTRACTED]
  src/components/TechCarousel/TechCarousel.tsx → src/components/Button/Button.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Projects data flow from myProjects** — claude_myprojects, claude_works_index_page, claude_works_name_ssg, claude_lastproject, claude_project_images, claude_project_description_markdown [EXTRACTED 1.00]
- **i18n system** — claude_usetranslation, claude_translation_files, claude_html_translations, claude_nextjs_pages_router, claude_menuitems [INFERRED 0.85]

## Communities (18 total, 5 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.06
Nodes (41): dependencies, eslint@^8.57.0, eslint-config-next@^15.3.3, framer-motion@^12.23.26, next@^15.3.3, postcss@^8.5.34, react@18.2.0, react-dom@18.2.0 (+33 more)

### Community 1 - "Project Conventions (CLAUDE.md)"
Cohesion: 0.06
Nodes (28): _app.tsx (MUI theme + scroll-to-top on route change), BoxMain card (rgb(51,54,57), orange hover, 24px radius), DeviceFrame, Framer Motion v12, lastProject = myProjects[0] shown on home, MainLayout (title, bigTitle), menuItems (nav, label is i18n key), MUI v5 + Emotion (+20 more)

### Community 2 - "react"
Cohesion: 0.09
Nodes (25): react, Button(), ButtonVariant, variants, SOCIALS, Header(), CameraIcon(), CloseIcon() (+17 more)

### Community 3 - "useTranslation"
Cohesion: 0.12
Nodes (27): buttonClass(), DeviceFrame(), Footer(), ArrowUpIcon(), LabCard(), PageHero(), Props, Panel() (+19 more)

### Community 4 - "[name].tsx"
Cohesion: 0.10
Nodes (17): next, Props, sizes, Variant, Lightbox(), Props, IDependencies, IProject (+9 more)

### Community 5 - "chef.tsx"
Cohesion: 0.09
Nodes (24): Chip, ChipInput(), add(), onKeyDown(), remove(), Props, EmptyState(), Props (+16 more)

### Community 6 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx (+11 more)

### Community 7 - "_app.tsx"
Cohesion: 0.33
Nodes (3): body, display, mono

### Community 8 - "i18n Translations"
Cohesion: 0.24
Nodes (5): MONOGRAM_BG, techs, en, es, langType

### Community 9 - "LabTemplate.tsx"
Cohesion: 0.21
Nodes (9): Props, LabTemplate(), Props, ZoneLabel(), Step, StepList(), chipClass, TagList() (+1 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 120 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Package Dependencies`, `useTranslation`, `[name].tsx`, `chef.tsx`, `_app.tsx`, `i18n Translations`, `LabTemplate.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals`, `production`, `personal` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06387921022067364 - nodes in this community are weakly interconnected._
- **Why does `useTranslation()` connect `useTranslation` to `react`, `[name].tsx`, `chef.tsx`, `i18n Translations`, `LabTemplate.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Project Conventions (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._
- **Why does `next` connect `[name].tsx` to `Package Dependencies`, `react`, `useTranslation`, `_app.tsx`, `i18n Translations`, `LabTemplate.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Theme design tokens (dark #111111, orange primary, DM Sans)` and `next/font Inter optimization`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._