# Graph Report - frontend  (2026-11-30)

## Corpus Check
- Corpus is ~15,511 words - fits in a single context window. You may not need a graph.

## Summary
- 262 nodes · 475 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 108,043 input · 0 output

## Community Hubs (Navigation)
- Package Dependencies
- Project Conventions (CLAUDE.md)
- Header & Navigation
- Shared UI Components
- Projects Data & DeviceFrame
- Cards, Arrows & Motion
- TypeScript Config
- App Shell & Theme
- i18n Translations
- npm Scripts
- Project Categories
- ESLint Config
- Next.js Config
- Carousel Library

## God Nodes (most connected - your core abstractions)
1. `@mui/material` - 23 edges
2. `useTranslation()` - 18 edges
3. `compilerOptions` - 17 edges
4. `next` - 15 edges
5. `MainLayout()` - 15 edges
6. `react` - 14 edges
7. `framer-motion` - 13 edges
8. `DeviceFrame()` - 12 edges
9. `Header()` - 11 edges
10. `Portfolio Personal (CLAUDE.md guide)` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Deploy on Vercel` --semantically_similar_to--> `Vercel deployment`  [INFERRED] [semantically similar]
  README.md → CLAUDE.md
- `next/font Inter optimization` --conceptually_related_to--> `Theme design tokens (dark #111111, orange primary, DM Sans)`  [AMBIGUOUS]
  README.md → CLAUDE.md
- `Home()` --calls--> `DeviceFrame()`  [EXTRACTED]
  src/pages/index.tsx → src/components/DeviceFrame/DeviceFrame.tsx
- `ProjectCard()` --calls--> `DeviceFrame()`  [EXTRACTED]
  src/pages/works/index.tsx → src/components/DeviceFrame/DeviceFrame.tsx
- `Header()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Header/Header.tsx → src/hooks/useTranslation.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Projects data flow from myProjects** — claude_myprojects, claude_works_index_page, claude_works_name_ssg, claude_lastproject, claude_project_images, claude_project_description_markdown [EXTRACTED 1.00]
- **i18n system** — claude_usetranslation, claude_translation_files, claude_html_translations, claude_nextjs_pages_router, claude_menuitems [INFERRED 0.85]

## Communities (15 total, 4 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.06
Nodes (44): dependencies, @emotion/cache@^11.10.5, @emotion/react@^11.10.5, @emotion/server@^11.10.0, @emotion/styled@^11.10.5, eslint@^8.57.0, eslint-config-next@^15.3.3, @mui/icons-material@^5.11.0 (+36 more)

### Community 1 - "Project Conventions (CLAUDE.md)"
Cohesion: 0.06
Nodes (28): _app.tsx (MUI theme + scroll-to-top on route change), BoxMain card (rgb(51,54,57), orange hover, 24px radius), DeviceFrame, Framer Motion v12, lastProject = myProjects[0] shown on home, MainLayout (title, bigTitle), menuItems (nav, label is i18n key), MUI v5 + Emotion (+20 more)

### Community 2 - "Header & Navigation"
Cohesion: 0.10
Nodes (23): next@^15.3.3, react@18.2.0, next, react, Header(), MenuButton(), Props, NavLink() (+15 more)

### Community 3 - "Shared UI Components"
Cohesion: 0.12
Nodes (21): @mui/material, BoxImage(), BoxStyles, BoxStylesProps, Props, CarouselOfTools(), StylesSlider, Footer() (+13 more)

### Community 4 - "Projects Data & DeviceFrame"
Cohesion: 0.12
Nodes (24): DeviceFrame(), FRAME_CONFIG, Indicator, Notch, Outer, Props, Screen, Variant (+16 more)

### Community 5 - "Cards, Arrows & Motion"
Cohesion: 0.14
Nodes (20): framer-motion@^12.23.26, framer-motion, Arrow(), ArrowStyled, Props, BoxMain(), BoxMainStyles, Props (+12 more)

### Community 6 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx (+11 more)

### Community 7 - "App Shell & Theme"
Cohesion: 0.33
Nodes (3): @mui/material/styles, TypeText, theme

### Community 8 - "i18n Translations"
Cohesion: 0.47
Nodes (3): en, es, langType

### Community 9 - "npm Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 10 - "Project Categories"
Cohesion: 0.40
Nodes (5): ProjectCategory, certification, personal, production, technical_test

## Ambiguous Edges - Review These
- `Theme design tokens (dark #111111, orange primary, DM Sans)` → `next/font Inter optimization`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **17 isolated node(s):** `next/core-web-vitals`, `production`, `personal`, `certification`, `technical_test` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 86 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@mui/material` connect `Shared UI Components` to `Package Dependencies`, `Header & Navigation`, `Projects Data & DeviceFrame`, `Cards, Arrows & Motion`, `App Shell & Theme`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals`, `production`, `personal` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06262626262626263 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Header & Navigation` to `Package Dependencies`, `Shared UI Components`, `Projects Data & DeviceFrame`, `Cards, Arrows & Motion`, `App Shell & Theme`, `i18n Translations`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Project Conventions (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `Package Dependencies` to `Header & Navigation`, `Cards, Arrows & Motion`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Theme design tokens (dark #111111, orange primary, DM Sans)` and `next/font Inter optimization`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._