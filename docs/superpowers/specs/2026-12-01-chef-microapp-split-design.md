# Separar "labs" del portfolio: chef personal como micro app

Fecha: 2026-12-01 · Estado: aprobado; implementado (stack ajustado, ver abajo)

## Intención y por qué

Hoy "Labs" es una sección del portfolio con un solo lab (`/labs/chef`), un mock sin backend. Ilemar quiere:

- Quitar la sección Labs del portfolio.
- Tratar el chef personal como un **proyecto personal real** que funciona como micro app aparte, en **su propio repo y subdominio**, porque son microproyectos que pueden escalar (backend, IA, costos propios).
- Que el portfolio solo lo muestre como un proyecto más, con enlace a la app en vivo.
- Que la app nueva conserve el sistema de diseño "Ilemar Brutal" (neubrutalismo, temas Brasa/Carbón).

## Objetivos

- Portfolio sin rutas, componentes, textos ni menú de labs; sigue pasando `pnpm build` y `pnpm lint`.
- Repo nuevo desplegable en Vercel en un subdominio (p. ej. `chef.<dominio>`), con la misma apariencia que el portfolio.
- El chef aparece primero en `myProjects.ts` y por tanto en home.
- La regla del design system queda escrita en el repo nuevo y sobrevive al cierre de Claude Design.

## No objetivos / anti-objetivos

- No construir backend ni IA real ahora: el chef sigue con datos mock.
- No crear paquete compartido de UI ni monorepo (se reconsidera si aparece una tercera app).
- Anti-objetivo: que el repo nuevo derive visualmente (colores, sombras o radios fuera de los tokens).

## Restricciones

- Claude Design standalone (claude.ai/design) cierra el **2026-12-14** y pasa a vivir dentro de Claude: no es fuente de verdad duradera. El acceso a su proyecto requiere `/design-login`.
- Convenciones del portfolio: Tailwind v4 con tokens en `globals.css`, sin `dark:`, animaciones solo vía `src/constants/animation.ts`, i18n con `useTranslation` en `en`/`es`, alias `@/*`, Conventional Commits + gitmoji.

## Enfoques considerados

| | Enfoque | Compromiso |
|---|---|---|
| **A (elegido)** | Copiar tokens y componentes base + `docs/design-system.md` que referencia Claude Design y este repo | Simple, independiente; los cambios de token se replican a mano |
| B | Paquete compartido (`@ilemar/brutal-ui`) | Una sola fuente, pero versionado/publicación/config Tailwind sobran con una app |
| C | Monorepo | Comparte todo pero contradice despliegues independientes |

Ilemar eligió A. Si aparece una tercera app y duele mantener copias, se extrae B.

## Diseño

### 1. Portfolio (este repo): eliminar labs

Eliminar:
- `src/pages/labs/` (`index.tsx`, `chef.tsx`)
- Componentes solo usados por labs: `LabTemplate`, `LabCard`, `ImageUploader`, `ChipInput`, `EmptyState`, `ErrorMessage`, `ThinkingIndicator`, `StepList`
- `src/constants/chefMock.ts`

Editar:
- `src/constants/menuItems.ts`: quitar la entrada `/labs`.
- `src/constants/traductions/en.ts` y `es.ts`: quitar `nav.labs`, `home.new_labs`, `home.all_labs`, `labs.*`, `chef.*`, `lab_template.*`, `back_labs`; revisar los textos de hero que mencionan "labs" (`"...y, ahora, labs con agentes de IA"`) y reescribirlos.
- `src/pages/index.tsx`: quitar el bloque "Nuevo · Laboratorios" (usa `LabCard`); `lastProject` ya muestra `myProjects[0]`.
- `src/constants/myProjects.ts`: añadir el chef primero, categoría `personal`, con descripción i18n (ambos idiomas) y capturas en `public/images/projects/chef-personal/`.
- Enlace externo: `IProject` ya tiene `link_external` y `works/[name].tsx` ya muestra el botón "Visit"; `link` sigue siendo `/works/<slug>`. No se añade ningún campo nuevo.

Se quedan: `Panel`, `TechTag`/`TagList` (usados por home, about, contact, works).

Tras el cambio: `pnpm build`, `pnpm lint`, `graphify update .`.

### 2. Repo nuevo: `chef-personal` (nombre a confirmar)

Stack igual al portfolio: Next 15 Pages Router con i18n nativo `en`/`es`, TypeScript strict, Tailwind v4, Framer Motion v12, pnpm, Node 24, Vercel.

Se copia del portfolio (sin modificar):
- `src/styles/globals.css` (tokens y temas), configuración de fuentes de `_app.tsx`, `_document.tsx` (script de tema), `next.config.js` (i18n)
- `src/constants/animation.ts`, `src/hooks/useTranslation.ts`
- Componentes base: `Button`, `Panel`, `ThemeToggle`, `LanguageSwitch`, `TechTag`, `PageHero`
- Layout mínimo: header y footer propios sencillos con enlace "← portfolio"; el footer enlaza de vuelta al portfolio.

Se mueve desde el portfolio (antes de borrarlo allí): la UI del chef (`chef.tsx` como página `index`), `chefMock.ts`, y sus componentes (`ImageUploader`, `ChipInput`, `EmptyState`, `ErrorMessage`, `ThinkingIndicator`, `StepList`), más sus claves de traducción.

Documentación en el repo nuevo:
- `CLAUDE.md` con stack, comandos, arquitectura y la regla: "No usar colores, sombras ni radios fuera de los tokens de `globals.css`; si falta un rol, añadirlo ahí y en el portfolio".
- `docs/design-system.md`: roles de color por tema, bordes 3px, sombras duras, radio 0, tipografías, reglas de uso, y **procedencia**: enlace al proyecto de Claude Design (pendiente de obtener con `/design-login`; si su URL cambia al migrar, actualizarla) y al repo del portfolio como origen del código.

Despliegue: nuevo proyecto de Vercel, subdominio con CNAME; en el portfolio, `link_external` apunta a él.

### Orden de ejecución

1. Crear repo nuevo y copiar base + UI del chef; verificar `pnpm build`/`lint` y que se ve igual que en el portfolio.
2. Desplegar en Vercel y asignar el subdominio.
3. En el portfolio: añadir proyecto chef con `link_external` y capturas.
4. En el portfolio: eliminar labs (lista de arriba), textos y menú; verificar build/lint.
5. Actualizar `CLAUDE.md` del portfolio (quitar menciones a `/labs` y `LabTemplate`) y el graph.

El orden deja el chef accesible en todo momento: no se borra en el portfolio hasta que el subdominio funciona.

## Ajuste posterior (decisión de Ilemar)

Como la app no necesita SEO, el repo nuevo usa **Vite + React 19 + Tailwind v4 (SPA)** en vez de Next, y solo incluye dependencias que realmente usa (react, react-dom, framer-motion + tooling). Consecuencias: i18n con un `LanguageProvider` propio (idioma por `localStorage`/`navigator.language`), fuentes por `<link>` de Google Fonts, script de tema en `index.html`, sin router. El enlace "← portfolio" del footer queda pendiente hasta conocer el dominio.

## Decisiones tomadas por mí (a revisar)

- Mantener i18n `en`/`es` en la app nueva, como el portfolio (con un provider propio).
- El nombre del repo y el subdominio quedan por definir (propuesta: `chef-personal`, `chef.<dominio>`).

## Pendiente del constructor

- Dominio real y nombre final del repo/subdominio.
- Confirmar qué componentes base necesita realmente la app nueva al copiar (copiar solo los que se usen).
- Rellenar el enlace de Claude Design en `docs/design-system.md` una vez autorizado `/design-login`.
