---
name: reel-animado
description: Crear reels y videos verticales animados (con efectos, sonido y música) con identidad de marca usando el sistema Remotion de la carpeta video/. Usar SIEMPRE que se pida un reel, video, motion graphic o animación, en cualquier marca. Describe cómo armar la pieza con un guion (ReelSpec) sin reescribir diseño, para gastar pocos tokens.
---

# Reel animado (sistema de video)

Un reel nuevo es **un archivo de guion**, no código de diseño. El diseño, las animaciones, los efectos de sonido y la música ya están hechos y se aplican solos. Nada plano: fondo en movimiento, formas flotando, cámara que empuja, texto palabra por palabra, paneles 3D, grano, sonidos y música.

## Reglas de ahorro (leer primero)
- **No reescribir ni leer el diseño**: no abrir `src/sistema/Reel.tsx`, `fx.tsx` ni `Art.tsx` salvo que haya que agregar un tipo de escena nuevo. Con `src/sistema/types.ts` y `src/reels/ejemplo.ts` alcanza.
- **Verificar con 2 o 3 imágenes fijas** (`npx remotion still <Id> out/x.png --frame=N`), no con capturas de todo el video. Borrar `out/` de pruebas después.
- **Renderizar una sola vez**, al final y con aprobación.

## Pasos
1. Marca y objetivo (CLAUDE.md). Marcas incluidas: `phi` (la marca por defecto: se usa si el guion no declara `brand`) y `nde` (ejemplo de marca cargada). Para la marca propia, ver la sección Marcas.
2. Guion por escena, **mostrarlo y esperar aprobación** (CLAUDE.md, flujo). El texto de pantalla = lo que dice la voz; no repetir el mismo texto en dos lugares.
3. Voz en off: pedirla o recibirla en `public/` (mp3). Medir frases: `npm run onsets -- public/mi-voz.mp3 <segundo en que arranca la voz>` (ejecutar en `video/`). Las palabras sueltas se estiman dentro de cada frase.
4. Copiar `src/reels/ejemplo.ts` a `src/reels/<nombre>.ts`, completar el `ReelSpec` (tipos en `src/sistema/types.ts`) y registrarlo en `src/reels/index.ts`.
5. Abrir el Studio (`npm run dev`, puerto 3000, composición con el `id` del reel) y mostrar la vista previa. Ajustar solo textos y tiempos.
6. Con aprobación expresa: `npx remotion render <Id> out/<Id>.mp4`. Informar ruta, duración y tamaño.

## Escenas disponibles (`type`)
- `headline`: titular grande, palabra por palabra, con resaltado de palabra clave (`highlights: {índice: segundo}`) y subrayado que se dibuja.
- `cards`: 2 a 4 paneles 3D numerados (`label`, `sub`, `at`) y píldora opcional (`badge`).
- `closing`: título grande, subtítulo, CTA, usuario (`handle`) y crédito.
Si hace falta algo distinto (ej. un número que cuenta, una comparación), agregar **un tipo de escena nuevo** en `Reel.tsx` + `types.ts` y documentarlo acá, para que quede disponible en todos los reels.

## Reglas fijas
- 1080x1920, 30 fps. Nada en los 250 px superiores e inferiores. Tiempos en segundos de la composición (voz en el seg. 1 → tiempo = audio + 1).
- Gancho en los primeros 3 s y CTA al cierre (CLAUDE.md). CTA y datos según la marca (CLAUDE.md). Datos: solo hechos reales.
- Créditos en piezas largas, con el texto que indique CLAUDE.md.
- **Sonido automático**: `src/sistema/sfx.ts` pone whoosh en cada cambio de escena, pop en palabras clave y paneles, golpe y campanita en el cierre. Música de fondo baja sola mientras habla la voz. Efectos y música se regeneran con `npm run audio` (sintetizados, sin derechos).
- Para una pieza muy distinta, reutilizar las piezas del motor (`src/sistema/fx.tsx`: Background, FloatingShapes, Grain, MaskText, Float3D, Camera).

## Marcas
Cada marca es un archivo en `src/marcas/` (`phi.ts`, `nde.ts`; la marca por defecto es `DEFAULT_BRAND` en `index.ts`): exporta su objeto `Brand` (colores, tipografías y opciones, tomados de CLAUDE.md) y carga sus tipografías con `@remotion/google-fonts`. Para sumar una marca: crear `src/marcas/<id>.ts` y agregarla en `src/marcas/index.ts` (su import y su línea en `BRANDS`); el `brand` del guion es ese `<id>`. No inventar valores: preguntar.

## Logos
- El isotipo de la marca (si `brand.isotipo` está definido) aparece solo, abajo a la derecha dentro del margen seguro. Con `halo` o `chip` se le suma un fondo para que se lea. Los logos no se recolorean ni se estiran.
- Un panel de `cards` puede llevar una imagen con `logo: { file: "logos/mi-logo.png", ratio: 1 }` (ratio = ancho / alto). Archivos en `video/public/logos/`.

## Ilustraciones (`art`)
`headline` y `cards` aceptan `art` (ilustración animada original, formas planas con los colores de la marca; sin personas reales, solo siluetas abstractas): `questions` (globos de pregunta), `answers` (pizarra tildada que da paso a la pregunta), `community` (siluetas conectadas en anillo), `avatars` (fila de siluetas), `build` (bloques que se apilan), `chat` (mensajes y avión de papel). Con `art` el titular sube y la ilustración ocupa el centro. `closing` acepta `hero` (imagen grande con halo, ej. isotipo a color). Código en `src/sistema/Art.tsx`; sonidos de cada una en `sfx.ts`. Usar más escenas cortas (2 a 4 s) con ilustración distinta en vez de una escena larga quieta. Para una ilustración nueva: agregar un componente en `Art.tsx`, su tipo en `ArtKind` y sus sonidos en `ART_SFX`.

## Referencias de estilo (`referencias/`)
- Antes de armar un reel, ver si hay referencias en `referencias/` (carpeta en la raíz del proyecto; léase su README). Leer solo los `estilo.md` relevantes, NO los videos: son fichas cortas y baratas.
- Si el usuario agrega una referencia nueva (video, capturas o link con `nota.txt`) y pide analizarla: correr `npm run frames -- ../referencias/<nombre>/video.mp4 [cantidad]` en `video/`, ver los cuadros extraídos (no más de 8) y escribir `referencias/<nombre>/estilo.md` con `referencias/_plantilla-estilo.md`. Apoyarse en `nota.txt`: el modelo no ve el movimiento ni oye el sonido, solo los cuadros y los tiempos.
- Se toman principios (ritmo, composición, transiciones, sonido), nunca diseños, personajes ni marcas de terceros. Si el estilo pide algo que el sistema no tiene, agregarlo como escena/ilustración nueva.
