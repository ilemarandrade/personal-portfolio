# Prompts para Claude Design: rebrand neubrutalista del portafolio

## Intención
Rebrand visual completo del portafolio a **neubrutalismo**, con un design system único que dé consistencia a toda la app y que además soporte una nueva sección de **laboratorios** (proyectos con agentes de IA que viven dentro del sitio; el primero: "chef personal" que propone recetas a partir de una foto de ingredientes). El entregable de esta tarea son los prompts para Claude Design, no código.

## Objetivos
- Auditar el diseño actual y detectar inconsistencias.
- Obtener un design system neubrutalista (tokens + componentes base) con 2–3 variantes de paleta, al menos una conservando el naranja de marca.
- Obtener mockups de las pantallas clave aplicando el sistema, incluida una plantilla de lab.

## No-objetivos
- Lógica, backend o API del chef (tarea aparte).
- Implementar el rebrand en código (vendrá después, a partir de lo que salga de Claude Design).

## Anti-objetivos
- Un sistema genérico que ignore los componentes reales de la app (`BoxMain`, `Header`, `DeviceFrame`, `Footer`, formulario de contacto, carrusel de herramientas).
- Neubrutalismo "de plantilla" que sacrifique legibilidad o contraste (WCAG AA mínimo).

## Restricciones
- Stack de destino: Next.js Pages Router + MUI v5 + Emotion; los tokens deben poder trasladarse a `createTheme` y a `styled()`.
- Bilingüe (en/es): los textos varían de longitud.
- Animaciones con Framer Motion (centralizadas).
- Responsive: xs / sm / md.

## Approaches
1. **Un solo prompt grande**: rápido, pero salta la auditoría e impide corregir la paleta antes de aplicarla.
2. **Secuencia de 3 prompts encadenados** — **elegido**: auditoría → design system → aplicación. Permite corregir entre pasos y cada salida es reutilizable.
3. **Restricción MUI desde el inicio**: limita la exploración visual; se incorpora en su lugar como sección de "entrega técnica" dentro del paso 2.

## Diseño
Un archivo `docs/design/claude-design-prompts.md` con tres prompts en español (copiables) y cómo usarlos:

1. **Auditoría** — entradas: URL del sitio (https://ilemarandrade.vercel.app/es, también `/en`) y/o repo. Salida: inventario de páginas (Home, About, Works, Works/[slug], Contact), componentes, colores, tipografía, espaciados, radios, sombras, estados; lista de inconsistencias priorizada. Sin proponer aún.
2. **Design system neubrutalista** — referencia a la auditoría. Salida: principios; 2–3 paletas (una con naranja `rgb(255,105,0)`) con roles semánticos y contraste verificado; tokens (color, borde, sombra dura offset/sin blur, radio, espaciado, tipografía, motion); componentes base con estados (botón, input, card de proyecto, nav, tag/badge, card de lab, uploader de imagen, estado de carga/IA); entrega técnica en forma de `createTheme` MUI + guía de uso.
3. **Aplicación** — referencia a la paleta elegida. Mockups desktop + mobile de Home, Works, detalle de proyecto, índice `/labs` y plantilla de lab ejemplificada con el chef (subir foto → ingredientes detectados → receta propuesta, con estados vacío/cargando/error).

Cada prompt incluye contexto del proyecto, formato de salida esperado y criterios de calidad.

## Decisiones propias (corregibles)
- Variantes de paleta en vez de fijarla de antemano.
- Prompts en español.
- Ubicación del archivo de prompts en `docs/design/`.
- `/labs` como nombre de ruta propuesto.
