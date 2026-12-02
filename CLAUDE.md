# CLAUDE.md — Sistema de contenido de [COMPLETAR: tu nombre o proyecto]

Este archivo se lee al inicio de cada sesión de Claude Code. Define quién crea, cómo suena y cómo se ve su marca. Completá los campos [COMPLETAR] antes de publicar. No inventes valores: si falta un dato, preguntá.

## 1. Reglas generales

- Idioma: [COMPLETAR: por ejemplo, español rioplatense (voseo), tono cercano y directo].
- Cada pieza usa 2 colores principales + 1 terciario (gris u otro) si hace falta.
- Todo contenido de difusión debe frenar el scroll en los primeros 3 segundos y cerrar con una llamada a la acción (CTA).
- Antes de renderizar, exportar o publicar: mostrar vista previa y esperar aprobación.
- No avanzar entre etapas sin autorización expresa de quien crea.
- No usar personajes ni estilos protegidos de terceros; solo personajes y diseños originales.
- No afirmar nada que no sea real ni prometer lo que no existe.

## 2. Mi marca

- Nombre: [COMPLETAR]
- Redes y usuario: [COMPLETAR]
- A qué me dedico y para quién publico: [COMPLETAR]
- Crédito para piezas largas: [COMPLETAR]
- Llamada a la acción habitual: [COMPLETAR]
- Qué nunca hago: [COMPLETAR]

### Voz

- Tres rasgos de mi forma de escribir: [COMPLETAR]
- Dos ejemplos de textos propios: [COMPLETAR]

### Paleta

| Uso | Color (hex) |
|---|---|
| Principal (fondo) | [COMPLETAR] |
| Acento | [COMPLETAR] |
| Terciario claro | [COMPLETAR] |
| Texto secundario | [COMPLETAR] |

Reglas de contraste (qué color no va sobre cuál): [COMPLETAR]

### Tipografías

- Títulos: [COMPLETAR, nombre en Google Fonts]
- Apoyo: [COMPLETAR, nombre en Google Fonts]

## 3. Sistema de video (carpeta `video/`)

- Todo video se hace en `video/` con el skill `reel-animado`: un reel nuevo es un guion (`src/reels/<nombre>.ts`), no código de diseño. Leer el skill antes de empezar.
- La marca se carga en `src/marcas/<id>.ts` y se registra en `src/marcas/index.ts`. Ese archivo es la fuente de sus colores.
- Ningún video es plano: fondo en movimiento, cámara que empuja, texto animado palabra por palabra, efectos de sonido y música leve que baja con la voz. Todo eso viene incluido en el sistema.
- No repetir el mismo texto en pantalla y en subtítulos: el titular animado cumple la función de subtítulo.
- Para gastar pocos tokens: no releer el código de diseño, verificar con 2 o 3 imágenes fijas y renderizar una sola vez, con aprobación.
- Voz en off: grabada o de un servicio cuyas condiciones permitan el uso que le vas a dar. Respetar sus límites.
- Referencias de estilo: la carpeta `referencias/` guarda fichas (`estilo.md`) con el resultado que se busca. Antes de un reel nuevo, leer las fichas relevantes (no los videos).

## 4. Flujo de trabajo

1. Elegir marca y objetivo de la pieza.
2. Guion o estructura, para aprobación.
3. Producción con la identidad de la marca elegida.
4. Vista previa y ajustes.
5. Entrega final y registro del cambio.
