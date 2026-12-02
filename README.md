# φ By Santino Nevora

φ By Santino Nevora 1.0 es un sistema para crear contenido animado con identidad de marca: de un guion a un reel con voz, sonido y movimiento, hecho con Remotion y Claude Code.

## Qué es y para quién

Es para **creadores individuales de contenido** que quieren hacer reels verticales (1080x1920, 30 cuadros por segundo) que mantengan siempre sus colores y tipografías.

Vos escribís un **guion**: un archivo de texto con las frases y el segundo en que aparece cada una. El sistema pone el diseño, las animaciones, los efectos de sonido y la música de fondo. La voz en off es opcional y la sumás vos como archivo de audio.

Está hecho con [Remotion](https://github.com/remotion-dev/remotion), una herramienta que crea videos a partir de código.

**¿Nunca usaste una terminal?** Empezá por la [guía paso a paso](GUIA.md).

## Qué necesitás

- **Node.js**, versión LTS (la estable, de soporte largo). Es el programa que hace funcionar el sistema.
- **Git**, para descargar el proyecto.
- **Claude Code**, opcional. Es un asistente de inteligencia artificial que puede escribir y ajustar el guion con vos.
- Conexión a internet para instalar y para cargar las tipografías.

**Sobre los costos:** este sistema es gratis, pero **usar Claude Code requiere un plan pago de Claude** (o una cuenta de la API, que se cobra por uso). El plan gratuito no lo incluye. No es obligatorio: podés usar todo sin inteligencia artificial, escribiendo el guion a mano. Remotion tiene sus propias condiciones (ver [Licencias](#licencias)).

## Instalación en 5 pasos

1. Instalá [Node.js LTS](https://nodejs.org/en/download).
2. Instalá [Git](https://git-scm.com/downloads/win).
3. Descargá el proyecto:
   ```powershell
   git clone https://github.com/santy-is-dev/phi-by-santino-nevora.git
   ```
4. Entrá a la carpeta del video e instalá lo necesario:
   ```powershell
   cd phi-by-santino-nevora/video
   ```
   ```powershell
   npm install
   ```
5. Abrí la vista previa:
   ```powershell
   npm run dev
   ```
   Se abre **Remotion Studio** en el navegador (normalmente en `http://localhost:3000`, una dirección que solo funciona en tu computadora). Para cerrarlo, volvé a la terminal y apretá `Ctrl + C`.

Si PowerShell responde que "la ejecución de scripts está deshabilitada en este sistema", escribí `npm.cmd` en lugar de `npm` (y `npx.cmd` en lugar de `npx`).

## Tu primer reel en unos 10 minutos

El tiempo es orientativo, sin voz en off y con todo ya instalado (sin verificar).

1. Dentro de `video/`, creá el archivo `src/reels/mi-primer-reel.ts` con esto:

   ```ts
   import type { ReelSpec } from "../sistema/types";

   export const miPrimerReel: ReelSpec = {
     id: "MiPrimerReel",
     brand: "phi",
     durationSec: 8,
     scenes: [
       { type: "headline", from: 0, to: 4, text: "Este es mi primer reel.", highlights: { 3: 1.5 } },
       { type: "closing", from: 4, to: 8, title: "Seguime.", titleAt: 4.2, cta: { text: "Escribime por mensaje", at: 5.2 } },
     ],
   };
   ```

2. En `src/reels/index.ts`, sumá la línea `import` junto a las otras y agregá `miPrimerReel` dentro de la lista `REELS`:

   ```ts
   import { miPrimerReel } from "./mi-primer-reel";
   ```

3. Con `npm run dev` abierto, elegí `MiPrimerReel` en la lista de la izquierda y miralo.
4. Abrí otra terminal en `video/` y generá una **imagen fija** para revisar (el cuadro 60 es el segundo 2):
   ```powershell
   npx remotion still MiPrimerReel out/prueba.png --frame=60
   ```
5. Si te gusta, creá el video:
   ```powershell
   npx remotion render MiPrimerReel out/MiPrimerReel.mp4
   ```

El resultado queda en `video/out/`. Para usar tus colores, escribir guiones más completos y agregar voz, seguí la [guía](GUIA.md).

## Comandos

Todos se ejecutan dentro de `video/`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre Remotion Studio, la vista previa. |
| `npx remotion still <id> out/prueba.png --frame=60` | Genera una imagen fija de un reel. |
| `npx remotion render <id> out/<id>.mp4` | Crea el video. |
| `npm run onsets -- public/mi-voz.mp3 1` | Mide cuándo empieza cada frase de una voz en off. |
| `npm run audio` | Vuelve a generar los efectos de sonido y la música. |
| `npm run frames -- <video> 8` | Extrae cuadros de un video de referencia. |
| `npm run lint` | Revisa errores en el código. |
| `npm run build` | Empaqueta el proyecto de Remotion (no crea el video). |
| `npm run upgrade` | Actualiza Remotion. |

## Licencias

- **Código:** licencia MIT. Texto completo en [LICENSE](LICENSE).
- **Documentación** (este archivo, la guía y los demás textos del proyecto): [Creative Commons Atribución 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es). Detalle en [LICENSE-DOCS.md](LICENSE-DOCS.md).
- **Remotion tiene su propia licencia**, aparte de las anteriores. Es gratis para individuos, para empresas con fines de lucro de hasta 3 personas y para organizaciones sin fines de lucro. Las empresas más grandes necesitan comprar una licencia de Remotion. Las condiciones pueden cambiar: leé la [licencia de Remotion](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) antes de usarlo en un trabajo.

## Marca y licencia

- **Código:** licencia MIT ([LICENSE](LICENSE)).
- **Documentación:** CC BY 4.0 ([LICENSE-DOCS.md](LICENSE-DOCS.md)).
- **Nombre e isotipo:** se regulan en [MARCA.md](MARCA.md). El nombre "φ By Santino Nevora" y el isotipo φ (`video/public/logos/phi-isotipo.svg`) no están licenciados para presentarse como identidad propia. Quien use el sistema debe crear su propia marca (ver la [guía](GUIA.md)).

## Soporte

Es un **proyecto personal en su versión 1.0**. Podés reportar un problema en la sección *Issues* del repositorio en GitHub. Las respuestas no tienen plazo y no hay garantía de que se resuelva cada pedido. Puede haber cosas que fallen o que cambien en versiones futuras.
