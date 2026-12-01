# Separar chef personal del portfolio — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mover el chef personal a un repo y subdominio propios con el mismo design system, y eliminar la sección Labs del portfolio dejando el chef como proyecto.

**Architecture:** Repo nuevo `chef-personal` (hermano de este: `C:\Users\Ilemar\Documents\Developments\chef-personal`) con el mismo stack, que copia tokens y componentes base del portfolio. El portfolio lo enlaza con `link_external`. Primero se construye y despliega el repo nuevo; solo después se borra labs del portfolio.

**Tech Stack (ajustado):** repo nuevo con Vite + React 19 + TypeScript strict + Tailwind v4 + Framer Motion, pnpm, Vercel; el portfolio sigue en Next 15.

**Spec:** `docs/superpowers/specs/2026-12-01-chef-microapp-split-design.md`

## Global Constraints

- No hay suite de tests: la verificación de cada tarea es `pnpm build` + `pnpm lint` (en el repo afectado) y revisión visual con `pnpm dev`.
- Claves i18n siempre en **ambos** `src/constants/traductions/en.ts` y `es.ts`.
- Alias `@/*` → `./src/*`. Sin variantes `dark:`. Sin colores/sombras/radios fuera de los tokens de `globals.css`.
- Variantes de Framer Motion solo en `src/constants/animation.ts`.
- Commits: `tipo: :emoji: descripción corta` (Conventional Commits + gitmoji). Al final del mensaje: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Nombre de repo `chef-personal` y subdominio `chef.<dominio>` son propuestas; confirmar con Ilemar antes de la Tarea 4.
- Claude Design standalone cierra el 2026-12-14: el enlace al proyecto en `docs/design-system.md` es "pendiente" hasta que Ilemar lo proporcione (`list_projects` de DesignSync devolvió vacío).

## Review Focus

- Clave i18n eliminada del portfolio pero aún usada en alguna página → `t()` devuelve `""` sin error; buscar con grep tras borrar.
- Import residual de un componente borrado (`StepList`, `LabCard`, etc.) → rompe `pnpm build`.
- Repo nuevo con `@theme` incompleto (falta un rol/fuente) → clases Tailwind sin efecto, se ve distinto al portfolio; comparar lado a lado en ambos temas.
- Tema inicial: `_document` debe aplicar `data-theme` antes del primer pintado también en el repo nuevo (sin parpadeo).
- Home del portfolio sin el bloque de labs: el layout de dos columnas del hero no debe quedar roto ni vacío.

---

### Task 1: Crear el repo nuevo con la base del design system

**Files:** (todos en `C:\Users\Ilemar\Documents\Developments\chef-personal`)
- Create: `package.json`, `tsconfig.json`, `next.config.js`, `postcss.config.*`, `.eslintrc.json`, `.gitignore`, `.nvmrc` copiados del portfolio
- Create: `src/styles/globals.css`, `src/pages/_app.tsx`, `src/pages/_document.tsx`, `src/constants/animation.ts`, `src/hooks/useTranslation.ts`, `src/constants/traductions/{en,es}.ts` (vacíos de contenido de portfolio)
- Create: `src/components/{Button,Panel,ThemeToggle,LanguageSwitch,TechTag,PageHero}/` copiados tal cual
- Create: `src/layout/MainLayout.tsx`, `src/components/Header/`, `src/components/Footer/` simplificados

**Interfaces:**
- Consumes: archivos del portfolio listados arriba (origen de verdad del código).
- Produces: `MainLayout({ title, children })`, `useTranslation()` → `{ t, language, changeTo }`, `animation` (de `@/constants/animation`), `Button`/`buttonClass`, `Panel`, `PageHero` con las mismas props que en el portfolio.

- [ ] **Step 1:** `git init` en la carpeta nueva; copiar los archivos de configuración desde el portfolio; en `package.json` cambiar `name` a `chef-personal` y quitar dependencias que no use (`react-hook-form`, `yup`, `react-markdown`) tras comprobar con grep que no se importan.
- [ ] **Step 2:** Copiar `globals.css`, `_app.tsx`, `_document.tsx`, `animation.ts`, `useTranslation.ts` y los componentes base sin modificar su lógica. En `_app.tsx` no cambiar fuentes ni `MotionConfig`.
- [ ] **Step 3:** Crear `MainLayout`, `Header` y `Footer` mínimos: el header lleva logo/nombre de la app, `ThemeToggle` y `LanguageSwitch` (sin menú de navegación); el footer lleva el enlace "← portfolio" (URL del portfolio en una constante en `src/constants/site.ts`) y copyright. Claves `nav.*` y `footer.*` necesarias en ambos idiomas.
- [ ] **Step 4:** Crear `src/pages/index.tsx` placeholder con `MainLayout` + `PageHero`.
- [ ] **Step 5:** `pnpm install && pnpm build && pnpm lint` → pasan.
- [ ] **Step 6:** `pnpm dev`: comprobar tema claro/oscuro y cambio de idioma; sin parpadeo de tema al recargar.
- [ ] **Step 7:** Commit `chore: :tada: Initial setup with portfolio design system`.

### Task 2: Mover la UI del chef al repo nuevo

**Files:** (repo nuevo)
- Create: `src/pages/index.tsx` (reemplaza el placeholder; contenido de `pages/labs/chef.tsx` del portfolio)
- Create: `src/constants/chefMock.ts`
- Create: `src/components/{ImageUploader,ChipInput,EmptyState,ErrorMessage,ThinkingIndicator,StepList}/`
- Modify: `src/constants/traductions/{en,es}.ts` añadiendo `uploader` y `chef` copiados del portfolio (ver `en.ts` líneas 295-299 y 323-370)

**Interfaces:**
- Consumes: Task 1 (`MainLayout`, `Panel`, `PageHero`, `Button`, `useTranslation`, `animation`).
- Produces: página `/` funcional equivalente a `/labs/chef`.

- [ ] **Step 1:** Copiar los componentes y `chefMock.ts` sin cambios de lógica. En `index.tsx`, quitar el uso de `LabTemplate` (y de `TagList`/`TechTag` si solo servía a esa plantilla): la página renderiza directamente su flujo (subir foto → pensar → recetas) dentro de `MainLayout` + `PageHero`, conservando `STEPS`, `Status`, `Photo`, `UploadError`, `startLoading`, `onFile`, `reset`, `another`. Si `LabTemplate` aportaba el bloque "cómo funciona" (`StepList`), moverlo inline a la página.
- [ ] **Step 2:** Copiar las claves i18n de `uploader` y `chef` a ambos idiomas; ajustar las que mencionaban "lab" a "app".
- [ ] **Step 3:** `pnpm build && pnpm lint` → pasan; sin imports huérfanos.
- [ ] **Step 4:** `pnpm dev` y recorrer el flujo completo (subida, error de archivo, carga, resultados, "otra foto") en ES y EN, ambos temas, y viewport móvil.
- [ ] **Step 5:** Commit `feat: :sparkles: Move personal chef UI from portfolio`.

### Task 3: Documentación del design system y CLAUDE.md del repo nuevo

**Files:**
- Create: `docs/design-system.md`, `CLAUDE.md`, `README.md` breve

**Interfaces:**
- Consumes: `globals.css` del repo nuevo (roles y tokens reales).
- Produces: referencia que futuros agentes leen antes de tocar estilos.

- [ ] **Step 1:** `docs/design-system.md`: tabla de roles de color por tema (Brasa/Carbón) leída de `globals.css`, bordes 3px, sombras duras `shadow-hard-*`, radio 0, fuentes (Bricolage Grotesque, Space Grotesk, JetBrains Mono), regla "el naranja nunca lleva texto blanco", y sección **Procedencia**: "Diseñado en Claude Design (enlace: PENDIENTE; standalone cierra 2026-12-14) e implementado en el repo del portfolio (`my-portfolio/frontend`), que es el origen del código; al cambiar un token, replicarlo en ambos repos."
- [ ] **Step 2:** `CLAUDE.md` al estilo del portfolio: stack, comandos (`pnpm dev/build/lint`), arquitectura (carpeta por componente con barrel, i18n propio, animaciones centralizadas), regla de tokens, commits y reglas de trabajo.
- [ ] **Step 3:** Commit `docs: :memo: Add design system reference and CLAUDE.md`.

### Task 4: Publicar repo y desplegar en el subdominio

**Files:** ninguno (acciones de Ilemar en GitHub, Vercel y DNS).

**Interfaces:**
- Produces: URL pública `https://chef.<dominio>` usada en la Tarea 5.

- [ ] **Step 1:** Confirmar con Ilemar el nombre final del repo y el subdominio.
- [ ] **Step 2:** (Ilemar, o Claude con su aprobación explícita) crear el repo en GitHub y hacer push; no se hace push sin confirmación.
- [ ] **Step 3:** (Ilemar) importar el repo en Vercel como proyecto nuevo, Node 24.x; añadir el dominio `chef.<dominio>` y el CNAME que Vercel indique en el DNS.
- [ ] **Step 4:** Verificar `https://chef.<dominio>`: carga, temas, idiomas y flujo completo en producción.

### Task 5: Añadir el chef como proyecto en el portfolio

**Files:**
- Modify: `src/constants/myProjects.ts` (insertar al inicio de `myProjects`)
- Modify: `src/constants/traductions/en.ts`, `es.ts` (nueva clave en `projects`)
- Create: `public/images/projects/chef-personal/{mobile,desktop}.png` (capturas del sitio desplegado)

**Interfaces:**
- Consumes: URL de la Tarea 4.
- Produces: proyecto con `slug: "chef-personal"`.

- [ ] **Step 1:** Añadir primero en `myProjects` un `IProject` con `name: "Chef personal"`, `slug: "chef-personal"`, `link: "/works/chef-personal"`, `environment: "NEXT JS WEB"`, `category: ProjectCategory.personal`, `link_external: "https://chef.<dominio>"`, `link_github` si el repo es público, `previews` (`mobile`, `tablet`) y `fullPage` (`mobile`, `desktop`) apuntando a las capturas, `description: ["projects.chef_personal.first_paragraph"]`, `isMarkdown: true`, `dependencies` con las dependencias reales del repo nuevo.
- [ ] **Step 2:** Añadir `projects.chef_personal.first_paragraph` en ambos idiomas (Markdown: qué es, que es una micro app con repo y despliegue propios, estado mock/IA futura).
- [ ] **Step 3:** `pnpm build && pnpm lint`; en `pnpm dev` ver el proyecto en home, `/works` y `/works/chef-personal` con el botón "Visit" apuntando al subdominio.
- [ ] **Step 4:** Commit `feat: :sparkles: Add personal chef as a project`.

### Task 6: Eliminar labs del portfolio

**Files:**
- Delete: `src/pages/labs/`, `src/constants/chefMock.ts`, `src/components/{LabTemplate,LabCard,ImageUploader,ChipInput,EmptyState,ErrorMessage,ThinkingIndicator,StepList}/`
- Modify: `src/constants/menuItems.ts` (quitar `/labs`), `src/pages/index.tsx` (quitar bloque labs y imports `LabCard`), `src/constants/traductions/en.ts` y `es.ts`

**Interfaces:**
- Consumes: Task 5 completada (el chef ya es proyecto del portfolio).

- [ ] **Step 1:** Borrar archivos y carpetas listados.
- [ ] **Step 2:** `menuItems.ts`: quitar la entrada `{ to: "/labs", label: "nav.labs" }`.
- [ ] **Step 3:** `pages/index.tsx`: reemplazar la columna derecha del hero (eyebrow `home.new_labs`, `LabCard`, enlace `home.all_labs`) por algo que no deje el grid roto: o bien pasar el hero a una columna, o bien mostrar el último proyecto; decidir viendo el resultado en `pnpm dev` y mantener el layout responsive. Quitar imports sin uso.
- [ ] **Step 4:** Traducciones en ambos idiomas: eliminar `nav.labs`, `home.new_labs`, `home.all_labs`, `detail.back_labs`, y las secciones `uploader`, `lab_template`, `labs`, `chef`; reescribir `footer.tagline` y `home.lead` sin mencionar labs.
- [ ] **Step 5:** Verificar con Grep que no quedan referencias: `labs`, `chef.`, `lab_template`, `uploader.`, `LabCard`, `LabTemplate`, `ImageUploader`, `ChipInput`, `StepList`, `EmptyState`, `ErrorMessage`, `ThinkingIndicator` en `src/`.
- [ ] **Step 6:** `pnpm build && pnpm lint` → pasan; `/labs` devuelve 404; home, about, works, contact se ven bien en ambos temas e idiomas.
- [ ] **Step 7:** Commit `refactor: :fire: Remove labs section from portfolio`.

### Task 7: Actualizar docs y knowledge graph del portfolio

**Files:**
- Modify: `CLAUDE.md` (quitar mención a `/labs`, `/labs/chef`, `LabTemplate`, `chefMock.ts`; añadir nota de que chef vive en otro repo y que los tokens se replican allí)
- Modify: `graphify-out/` (regenerado)

- [ ] **Step 1:** Editar `CLAUDE.md` de la sección Arquitectura.
- [ ] **Step 2:** Ejecutar `graphify update .`.
- [ ] **Step 3:** Commit `docs: :memo: Update CLAUDE.md after labs split`.
