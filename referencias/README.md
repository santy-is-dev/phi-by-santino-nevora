# Referencias de estilo para reels

Acá se guardan reels de ejemplo (propios o de otros creadores) para enseñarle al modelo qué resultado se busca.
El modelo **no mira el video entero**: se extraen unos cuadros y se escribe UNA vez una ficha corta (`estilo.md`).
Las próximas sesiones leen solo esa ficha, que es barata, no el video. Así se gastan pocos tokens.

## Cómo agregar una referencia
1. Crear una carpeta: `referencias/<nombre-corto>/` (ej. `kinetic-texto-rapido`).
2. Poner adentro el video (`video.mp4`) o, si no se puede descargar, capturas de pantalla (`captura1.png`...) y un `link.txt` con la URL.
3. Escribir 3 o 4 líneas en `nota.txt`: qué te gusta (ritmo, texto, sonido, transiciones) y qué NO querés copiar. Es lo más importante: el modelo no oye ni ve el movimiento, esto se lo dice vos.
4. Pedirle al modelo: "analizá la referencia `<nombre>`". Va a correr `npm run frames -- ../referencias/<nombre>/video.mp4` (en `video/`), mirar los cuadros y generar `estilo.md` con la plantilla de `_plantilla-estilo.md`.
5. Opcional: marcar en `estilo.md` a qué marca aplica (el nombre de tu marca o todas).

## Cómo se usa
Al pedir un reel nuevo, el modelo lee los `estilo.md` relevantes y los combina con el sistema (`video/`, skill `reel-animado`). Podés decir "con el estilo de `<nombre>`".

## Reglas
- Se aprenden **principios** (ritmo, composición, tipo de transición, uso del sonido), no se copian diseños, personajes ni marcas de terceros (CLAUDE.md).
- Si el estilo pide algo que el sistema no tiene, se agrega como escena o ilustración nueva (una sola vez; después queda disponible).
- Mejor pocas referencias claras que muchas mezcladas: 1 a 3 por estilo.
