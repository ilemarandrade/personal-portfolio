# Rebrand neubrutalista: prompts para Claude Design → implementación en Claude Code

## 0. Cómo usar (paso a paso)

1. Abre Claude Design en un **proyecto nuevo** (o crea un diseño desde claude.ai). Adjunta la URL https://ilemarandrade.vercel.app/es. Si te deja conectar el repo de GitHub o subir capturas, hazlo: mejora la auditoría.
2. Pega el **Prompt 1 (Auditoría)**. Revisa el inventario; si falta una página o componente, pídele que lo complete. No avances hasta que refleje bien tu sitio actual.
3. En el mismo proyecto pega el **Prompt 2 (Design system)**. Te dará 2–3 paletas. Itera ahí ("más contraste", "sombra más corta", "otra tipografía") hasta que una te convenza. Anota el nombre de la paleta elegida.
4. Pega el **Prompt 3 (Aplicación)** reemplazando `<PALETA_ELEGIDA>`. Revisa las pantallas en desktop y mobile; itera hasta que te gusten.
5. **Exporta el resultado.** Lo más útil para Claude Code, en este orden de preferencia:
   - El **link del diseño/artifact en claude.ai** (Claude Code puede leerlo directamente), o la opción de handoff/exportar a Claude Code si aparece.
   - Si no: exporta el HTML/ZIP del diseño y guárdalo en `docs/design/export/`, más capturas por pantalla en `docs/design/screens/`.
   - Copia también el bloque `createTheme` y la tabla de tokens que salieron del Prompt 2 en `docs/design/tokens.md`.
6. En Claude Code, dentro de este repo, pega el **Prompt 4 (Implementación)**. Empezará por el tema y los componentes base, y luego página por página, para que puedas revisar cada paso.

> Nota: el Claude Design standalone (claude.ai/design) cierra el 14 de diciembre de 2026 y pasa a vivir dentro de Claude como diseños/artifacts. El flujo es el mismo; lo que cambia es dónde lo abres.

---

## 1. Auditoría

```text
Actúa como diseñador/a de producto senior especializado/a en design systems.

Contexto: es mi portafolio personal de desarrollador frontend: https://ilemarandrade.vercel.app/es (también existe /en). Stack: Next.js 15 (Pages Router), MUI v5 + Emotion, Framer Motion, bilingüe en/es. Voy a hacer un rebrand completo a NEUBRUTALISMO y además el sitio alojará "laboratorios": proyectos con agentes de IA que viven dentro del portafolio (el primero será un chef personal que, a partir de una foto de ingredientes, propone una receta).

Tarea de ESTE paso: solo auditar, todavía NO propongas soluciones ni estilos nuevos.

Recorre estas páginas: Home, About, Works (listado agrupado por categoría), detalle de proyecto (/works/<slug>) y Contact, en desktop y mobile.

Entrégame:
1. Inventario de componentes, con dónde aparece cada uno. Como referencia, en el código existen: Header (logo/nombre, NavLink, MenuButton móvil, botón "Get in touch"), selector de idioma, BoxMain (card de proyecto), BoxImage, DeviceFrame (mockups de móvil/tablet), CarouselOfTools (carrusel de tecnologías), formulario de contacto, Footer, ScrollToTop, título grande animado de cada página.
2. Inventario de estilos realmente usados: colores (hex/rgb y dónde), tipografías, tamaños y pesos, espaciados, border-radius, sombras, bordes, animaciones/transiciones.
3. Estados de interacción existentes por componente (hover, focus, active, disabled) y cuáles faltan.
4. Lista priorizada (alta/media/baja) de inconsistencias y problemas: valores repetidos con pequeñas diferencias, contraste insuficiente, jerarquía tipográfica confusa, problemas de responsive, foco no visible, etc.

Formato: tablas concisas + la lista priorizada. Sé concreto, cita la página y el elemento.
```

## 2. Design system neubrutalista

```text
Con base en la auditoría anterior (úsala como fuente de verdad sobre qué componentes existen), diseña un design system NEUBRUTALISTA para todo el portafolio.

Principios a respetar: bordes negros gruesos, sombras duras desplazadas sin blur, colores planos y saturados, tipografía con mucha personalidad y jerarquía clara, poco o ningún border-radius, layouts con bloques visibles. Pero sin sacrificar legibilidad: contraste mínimo WCAG AA en todo texto.

Entrégame:
1. 3–5 principios del sistema, en una línea cada uno.
2. 2–3 PALETAS alternativas con nombre. Al menos una debe conservar mi naranja de marca rgb(255, 105, 0). Para cada paleta: roles semánticos (background, surface, text-primary, text-secondary, primary, accent, border, success, warning, error, focus) y ratio de contraste de las combinaciones texto/fondo principales. Muestra cada paleta aplicada a una card y un botón para compararlas.
3. Tokens: color, borde (grosores), sombra dura (offsets por nivel y color), radio, escala de espaciado, tipografía (familias, escala, pesos, line-height), motion (duraciones, easing, y comportamiento con prefers-reduced-motion).
4. Componentes base con estados default/hover/active/focus-visible/disabled: botón (primario, secundario, ghost), input y textarea, card de proyecto, navegación (desktop y menú móvil), selector de idioma, tag/badge de tecnología, card de laboratorio, uploader de imagen (drag & drop + tomar foto en móvil), indicador de "la IA está pensando", estado vacío y mensaje de error.
5. Tabla de mapeo: componente actual (de la auditoría) → componente nuevo del sistema.
6. Entrega técnica: un objeto `createTheme` de MUI v5 en TypeScript con la paleta recomendada (palette, typography, shape, shadows y overrides de MuiButton, MuiTextField/MuiOutlinedInput, MuiCard), más una breve guía de cómo usar los tokens dentro de `styled()` de Emotion.

Ten en cuenta que los textos existen en inglés y español (el español suele ser más largo): los componentes no deben romperse.
```

## 3. Aplicación a pantallas

```text
Usa el design system anterior con la paleta "<PALETA_ELEGIDA>". No inventes componentes nuevos: si falta alguno, agrégalo primero al sistema y dime cuál.

Diseña, en desktop Y mobile, con textos en español:
1. Home: presentación, último proyecto destacado, carrusel de tecnologías, CTA de contacto y un acceso visible a los Laboratorios.
2. Works: listado de proyectos agrupados por categoría (producción, personales, pruebas técnicas, certificaciones).
3. Detalle de proyecto: título, descripción larga, tecnologías, previews en marcos de dispositivo y capturas de página completa que se abren en lightbox.
4. /labs: índice de laboratorios (cards con nombre, descripción corta, estado "beta/nuevo", tecnologías/modelos usados).
5. Plantilla de laboratorio, ejemplificada con "Chef personal":
   - Estado vacío: explicación breve + uploader de foto de ingredientes.
   - Cargando: preview de la foto + indicador de "la IA está pensando".
   - Resultado: ingredientes detectados (editables como chips) + receta propuesta (nombre, tiempo, dificultad, pasos) + botón para generar otra opción.
   - Error: imagen inválida o fallo del servicio, con acción para reintentar.
   La plantilla debe ser reutilizable para futuros labs (cabecera del lab, zona de input, zona de resultado, nota "cómo funciona").
6. Header, menú móvil y footer actualizados.

Mantén la consistencia: mismos tokens, mismas sombras y bordes en todo. Al final lista los componentes usados por pantalla.
```

---

## 4. Implementación en Claude Code

Pega esto en Claude Code dentro de este repo, reemplazando los placeholders:

```text
Quiero implementar el rebrand neubrutalista diseñado en Claude Design.

Fuentes del diseño:
- Diseño: https://claude.ai/artifact/GBPM2Q1fFovQQGcNXig6Yg https://claude.ai/artifact/MZyR89W4BmVVQqmrxdbomd
- Tokens y createTheme: docs/design/tokens.md
- Capturas (si hay): docs/design/screens/
- Prompts usados: docs/design/claude-design-prompts.md

Alcance: solo diseño/UI. La lógica y el backend del chef NO entran; la plantilla del lab puede usar datos mock.

Orden de trabajo, con una pausa para que revise al final de cada fase:
1. Tema: reemplazar src/styles/theme.ts con los tokens del diseño.
2. Componentes base: actualizar BoxMain, Header, Footer, botones, inputs, Languages, DeviceFrame, etc. según la tabla de mapeo.
3. Páginas existentes: Home, About, Works, Works/[name], Contact.
4. Nuevas: /labs (índice) y la plantilla de lab con el Chef en modo mock, agregando "labs" al menú y las traducciones en en.ts y es.ts.

Respeta CLAUDE.md (alias @/, variantes de Framer Motion en src/constants/animation.ts, shouldForwardProp, i18n en ambos idiomas). Verifica cada fase con pnpm build y pnpm lint y muéstrame la página corriendo.
```
