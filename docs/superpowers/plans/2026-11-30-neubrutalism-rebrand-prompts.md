# Prompts Claude Design (rebrand neubrutalista) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Producir `docs/design/claude-design-prompts.md` con 3 prompts encadenados (auditoría → design system → aplicación) listos para pegar en Claude Design.

**Architecture:** Un único documento Markdown en español. Cada prompt va en un bloque de código copiable, precedido de "cuándo usarlo / qué adjuntar" y seguido de "qué revisar antes de pasar al siguiente".

**Tech Stack:** Markdown. Contexto del destino: Next.js 15 Pages Router, MUI v5 + Emotion, Framer Motion, i18n en/es.

**Spec:** `docs/superpowers/specs/2026-11-30-neubrutalism-rebrand-prompts-design.md`

## Global Constraints

- Idioma de los prompts: español.
- URL a auditar: https://ilemarandrade.vercel.app/es (y `/en`).
- Naranja de marca a conservar en al menos una paleta: `rgb(255, 105, 0)`.
- Contraste mínimo WCAG AA.
- Componentes reales a mapear: `BoxMain`, `Header` (NavLink, MenuButton, ButtonGetinTouch), `DeviceFrame`, `BoxImage`, `Footer`, `CarouselOfTools`, `Languages`, `ScrollToTop`, formulario de contacto (`Forms/Contact`).
- Páginas actuales: Home, About, Works, Works/[slug], Contact. Nuevas: `/labs`, `/labs/<slug>`.
- Fuera de alcance: backend/lógica del chef, implementación en código.

## Review Focus

1. Prompt 2 sin ancla a la auditoría → Claude Design inventa componentes; cada prompt debe pedir explícitamente usar la salida del anterior.
2. Textos en/es de distinta longitud → pedir mockups con el idioma más largo (es) y botones que no rompan.
3. Estados del lab (vacío, cargando IA, error de imagen inválida, resultado) → deben aparecer explícitos en el prompt 3.
4. Mobile → cada pantalla del prompt 3 debe pedir desktop y mobile.
5. Accesibilidad con sombras duras/bordes → foco visible y `prefers-reduced-motion` pedidos en el prompt 2.

---

### Task 1: Documento de prompts

**Files:**
- Create: `docs/design/claude-design-prompts.md`

**Interfaces:**
- Produces: secciones `## 0. Cómo usar`, `## 1. Auditoría`, `## 2. Design system neubrutalista`, `## 3. Aplicación a pantallas`, cada una con un bloque ```` ```text ```` copiable.

- [ ] **Step 1: Escribir `## 0. Cómo usar`** — orden, qué adjuntar en cada paso (URL; opcional repo o capturas), y que se elige una paleta entre el paso 2 y el 3.
- [ ] **Step 2: Escribir prompt 1 (Auditoría)** — rol, contexto del proyecto, páginas y componentes de Global Constraints, salida: inventario (color, tipografía, espaciado, radios, sombras, estados por componente) + inconsistencias priorizadas; prohíbe proponer soluciones.
- [ ] **Step 3: Escribir prompt 2 (Design system)** — referencia a la auditoría; principios neubrutalistas; 2–3 paletas con roles semánticos y ratios de contraste (una con `rgb(255,105,0)`); tokens: color, borde, sombra dura (offset, sin blur), radio, espaciado, tipografía, motion; componentes base con estados (default/hover/active/focus/disabled): botón, input, card de proyecto, nav, tag, card de lab, uploader de imagen, indicador de "IA pensando"; tabla de mapeo componente actual → nuevo; entrega técnica: `createTheme` MUI v5 + guía de uso de tokens en `styled()`; foco visible y reduced-motion.
- [ ] **Step 4: Escribir prompt 3 (Aplicación)** — placeholder `<PALETA_ELEGIDA>`; desktop + mobile de Home, Works, detalle de proyecto, `/labs`, plantilla de lab con chef (subir foto → ingredientes detectados → receta) y estados vacío/cargando/error/resultado; textos en español.
- [ ] **Step 5: Verificar contra la spec** — cada punto de Global Constraints y Review Focus aparece en algún prompt (revisión manual línea por línea).
- [ ] **Step 6: Commit**

```bash
git add docs/design/claude-design-prompts.md docs/superpowers/specs/2026-11-30-neubrutalism-rebrand-prompts-design.md docs/superpowers/plans/2026-11-30-neubrutalism-rebrand-prompts.md
git commit -m "docs: :memo: add Claude Design prompts for neubrutalism rebrand"
```
