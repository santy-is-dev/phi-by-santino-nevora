# Guía paso a paso

Para quien nunca usó una terminal. Está pensada para **Windows**; al final hay una [nota para Mac](#nota-para-mac).

Tres palabras que vas a ver seguido:

- **Terminal:** una ventana donde le das órdenes a la computadora escribiendo.
- **Comando:** cada una de esas órdenes. Se escribe (o se pega) y se confirma con `Enter`.
- **Repositorio** (o *repo*): la carpeta del proyecto publicada en GitHub, un sitio donde se guarda código.

## 1. Abrir PowerShell

PowerShell es la terminal que trae Windows. Dos formas de abrirla:

- Apretá `Win + X` (la tecla con el logo de Windows y la X) y elegí **Windows PowerShell** o **Terminal**.
- O abrí el menú Inicio, escribí **PowerShell** y apretá `Enter`.

Para pegar un comando copiado, usá `Ctrl + V` o clic derecho dentro de la ventana.

## 2. ¿Ya tenés Node y Git?

Escribí cada comando y apretá `Enter`:

```powershell
node -v
```

```powershell
git --version
```

Si responden con un número de versión, ya los tenés. Node tiene que ser 20.19 o más nuevo dentro de la serie 20, 22.13 o más nuevo dentro de la 22, o 24 en adelante.

Si aparece un mensaje que dice que el término **"no se reconoce"** como nombre de un comando, pasa una de estas dos cosas:

1. El programa **no está instalado**: seguí con el paso 3.
2. Lo instalaste recién y la terminal todavía no se enteró: **cerrá PowerShell, volvé a abrirlo** y probá otra vez.

## 3. Instalar Node.js y Git

**Node.js**

1. Entrá a la [página de descarga de Node.js](https://nodejs.org/en/download).
2. Descargá el instalador para Windows (archivo `.msi`) de la versión **LTS**.
3. Abrilo y tocá **Siguiente** (*Next*) en todo, aceptando los términos si estás de acuerdo.
4. Windows te va a pedir **permiso de administrador** (una ventana que pregunta si permitís que el programa haga cambios). Tenés que aceptar. Si la computadora no es tuya, pedile a quien la administra.

**Git**

1. Entrá a la [página de descarga de Git para Windows](https://git-scm.com/downloads/win).
2. Descargá el instalador (*Standalone Installer*) que corresponde a tu computadora; en la mayoría es **x64**.
3. Abrilo, aceptá el permiso de administrador y tocá **Siguiente** en todo, dejando las opciones como vienen.

Al terminar, **cerrá y volvé a abrir PowerShell** y repetí el paso 2.

## 4. Claude Code (opcional)

**Claude Code** es un asistente de inteligencia artificial que lee los archivos del proyecto, los edita y ejecuta comandos, pidiéndote permiso según cómo lo configures. Sirve para pedirle en palabras normales cosas como "armá un guion de 20 segundos sobre tal tema".

**Requiere un plan pago de Claude** (Pro, Max, Team o Enterprise) o una cuenta de la API, que se cobra por uso. **No es obligatorio:** todo lo de esta guía se puede hacer a mano.

Hay dos formas de usarlo:

- **En la app de escritorio de Claude:** abrí la pestaña **Code** (en la versión actual aparece con el símbolo `</>`; si ves solo íconos, pasá el mouse por encima para ver el nombre) y elegí la carpeta del proyecto. No necesita instalar nada más para usar esa pestaña.
- **En la terminal:** instalalo con este comando de PowerShell:
  ```powershell
  irm https://claude.ai/install.ps1 | iex
  ```
  Ese comando descarga un instalador de `claude.ai` y lo ejecuta. Después cerrá y abrí PowerShell, entrá a la carpeta del proyecto y escribí:
  ```powershell
  claude
  ```

> El proyecto trae un archivo `CLAUDE.md`, una plantilla con las instrucciones que Claude Code lee al empezar. Antes de pedirle un reel, abrilo y **completá los campos marcados `[COMPLETAR]`**: quién sos, cómo escribís, tus colores y tus tipografías.

## 5. Descargar el proyecto y arrancar

Primero ubicate en la carpeta donde querés guardarlo. `cd` significa "ir a una carpeta". Para ir a Documentos:

```powershell
cd $HOME\Documents
```

**Clonar** es descargar una copia del repositorio:

```powershell
git clone https://github.com/santy-is-dev/phi-by-santino-nevora.git
```

Entrá a la carpeta donde está el sistema de video:

```powershell
cd phi-by-santino-nevora\video
```

Instalá las piezas que el proyecto necesita (puede tardar unos minutos):

```powershell
npm install
```

Abrí la vista previa:

```powershell
npm run dev
```

Se abre **Remotion Studio** en el navegador. A la izquierda está la lista de videos; `PhiPresentacion` es el de demostración. Dejá esa terminal abierta mientras trabajás. Para cerrarlo: `Ctrl + C`.

Cada vez que vuelvas a trabajar, abrí PowerShell, entrá a la carpeta y arrancá:

```powershell
cd $HOME\Documents\phi-by-santino-nevora\video
```

```powershell
npm run dev
```

Para editar archivos alcanza con el Bloc de notas, aunque un editor de código (por ejemplo, Visual Studio Code) marca mejor los errores. Guardá siempre en formato **UTF-8** para que las tildes se vean bien.

## 6. Crear tu marca

Una marca son tus colores y tipografías. Son dos cambios: **un archivo nuevo** en `src/marcas/` y **registrarlo** en `src/marcas/index.ts`.

### El archivo

La marca φ, que viene incluida (`src/marcas/phi.ts`), sirve de modelo; `src/marcas/nde.ts` es otro ejemplo ya cargado. Creá `src/marcas/mimarca.ts` con esta versión reducida, que usa sus mismos colores, y cambiá los valores por los tuyos:

```ts
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import type { Brand } from "../sistema/brand";

const titulos = loadPlayfair("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily;
const apoyo = loadPoppins("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }).fontFamily;

export const MIMARCA: Brand = {
  id: "mimarca",
  name: "Mi marca",
  primary: "#15171C", // fondo
  accent: "#D9A93F", // color de resaltado
  neutral: "#F4F1EA", // claro, para las tarjetas
  neutralDark: "#D6D2C8", // detalles sobre el claro
  bgDark: "#0D0F12", // extremo oscuro del fondo
  bgLight: "#23262D", // extremo claro del fondo (opcional)
  white: "#FFFFFF", // texto principal
  display: titulos,
  body: apoyo,
  displayWeight: 700,
};
```

Cosas a tener en cuenta:

- Los colores van en formato **hexadecimal de 6 cifras** (`#RRGGBB`).
- Usá un `primary` oscuro: el texto principal va encima y en el cierre se usa como color de letra sobre un botón blanco.
- Las tipografías salen de Google Fonts, a través de `@remotion/google-fonts/NombreSinEspacios`.
- **Logo (opcional):** guardá la imagen en `public/logos/` y agregá `isotipo: { file: "logos/mi-logo.png", w: 120, h: 120 }` (ancho y alto en píxeles, respetando la proporción). Aparece abajo a la derecha.
- Tu usuario y tu crédito **se escriben en la escena de cierre del guion**. El archivo de la marca puede tener campos con el mismo nombre (`handle` y `credit`), pero esos **no se muestran en el video**.

> **Revisá `handle` y `credit` en la escena de cierre de cada guion** (sobre todo si copiaste uno de los incluidos): ahí se escriben el usuario y el crédito que aparecen en el video, y si no los cambiás saldrá con datos que no son tuyos.

- `src/marcas/phi.ts` tiene además ajustes opcionales (formas de fondo, números y dibujo propio de un carácter). Están explicados en `src/sistema/brand.tsx`.

### El registro

En `src/marcas/index.ts` agregá el `import` junto a los otros:

```ts
import { MIMARCA } from "./mimarca";
```

y una línea dentro de `BRANDS`:

```ts
  mimarca: MIMARCA,
```

Ese nombre (`mimarca`) es el que ponés en `brand` en tus guiones. Si un guion no tiene `brand`, se usa la marca definida en `DEFAULT_BRAND` (hoy, `phi`), en ese mismo archivo.

## 7. Escribir un guion (ReelSpec)

Un **ReelSpec** es la ficha de tu reel: nombre, duración y escenas. Los tiempos van en **segundos desde el inicio del video**.

Creá `src/reels/mi-reel.ts`:

```ts
import type { ReelSpec } from "../sistema/types";

export const miReel: ReelSpec = {
  id: "MiReel",
  brand: "phi", // cambialo por tu marca
  durationSec: 14,
  scenes: [
    { type: "headline", from: 0, to: 4, text: "¿Te cuesta arrancar un video?", highlights: { 4: 1.8 }, art: "questions" },
    {
      type: "cards", from: 4, to: 9.5, text: "Probá en tres pasos.",
      items: [
        { label: "Idea", sub: "Una sola", at: 4.8 },
        { label: "Guion", sub: "Frases cortas", at: 5.5 },
        { label: "Revisión", sub: "Antes de publicar", at: 6.2 },
      ],
    },
    {
      type: "closing", from: 9.5, to: 14, title: "Tu turno.", titleAt: 9.7,
      cta: { text: "Contame tu idea", at: 10.7 },
      handle: { text: "@tu_usuario", at: 11.4 },
    },
  ],
};
```

Y registralo en `src/reels/index.ts`: sumá el `import` junto a los otros y agregá `miReel` dentro de la lista `REELS`.

```ts
import { miReel } from "./mi-reel";
```

### Tipos de escena

| `type` | Qué muestra | Datos |
|---|---|---|
| `headline` | Título grande que entra palabra por palabra | `text`; opcionales: `highlights`, `size`, `stagger`, `art` |
| `cards` | Título y tarjetas numeradas (pensado para 2 a 4) | `text`, `items` (`label`, `at`, opcional `sub`); opcionales: `highlights`, `badge` (`text`, `at`), `art` |
| `closing` | Cierre | `title`, `titleAt`; opcionales: `titleSize`, `subtitle`, `cta`, `handle`, `credit`, `hero` (imagen grande) |

- Todas llevan `from` (cuándo empieza) y `to` (cuándo termina). La última termina en el mismo segundo que `durationSec`.
- `highlights: { 4: 1.8 }` resalta la palabra número 4 en el segundo 1,8. **Se cuenta desde 0**: en "¿Te cuesta arrancar un video?", `¿Te` es la 0 y `video?` es la 4. Si ponés un número que no existe, no se resalta nada.
- `art` agrega una ilustración animada: `questions`, `answers`, `community`, `avatars`, `build` o `chat`.
- El `id` solo puede tener letras, números y guiones (sin espacios ni guion bajo).
- `music: false` apaga la música de fondo.
- Los decimales se escriben con punto (`4.8`).

Consejo: poné la frase más fuerte en los primeros 3 segundos y terminá con una llamada a la acción.

## 8. Voz en off (opcional)

Podés **grabar tu propia voz** o generarla con un servicio de texto a voz.

Una opción es [SpeechGen](https://speechgen.io/en/tts-spanish/), que ofrece voces en español de Argentina (`es-AR`). Según su web, consultada en diciembre de 2026:

- Sin cuenta: hasta **1.000 caracteres** gratis (letras, espacios y signos).
- Con cuenta gratuita: **3.000 caracteres más por día durante 7 días**.
- Después es pago.

Estos límites pueden cambiar y conviene confirmarlos en su sitio, igual que las condiciones de uso comercial. También hay otros servicios de texto a voz; revisá sus condiciones antes de publicar. **Respetá los límites de cada servicio:** si no te alcanza, acortá el guion, grabá tu voz o pagá el plan.

Descargá el audio en **MP3** y guardalo en la carpeta `public/`, por ejemplo `public/mi-voz.mp3`. Usá un nombre nuevo para no pisar archivos que ya estén ahí.

Para saber cuánto dura:

```powershell
npx remotion ffprobe public/mi-voz.mp3
```

Buscá la línea `Duration`. Después sumá esto a tu guion, junto a `durationSec`:

```ts
  voice: { file: "mi-voz.mp3", startAt: 1, durationSec: 12 },
```

`startAt` es el segundo del video en que arranca la voz y `durationSec`, lo que dura el audio. La duración total del reel tiene que alcanzar para las dos cosas. La música baja sola mientras habla la voz.

## 9. Medir cuándo empieza cada frase

El comando `onsets` busca las pausas del audio. El último número es el mismo `startAt` de tu guion:

```powershell
npm run onsets -- public/mi-voz.mp3 1
```

Te devuelve una lista con el segundo aproximado en que empieza cada frase. Usalos en `from`, `to`, `at` y `highlights`. El momento de cada palabra suelta es una estimación: ajustalo mirando la vista previa.

## 10. Revisar y renderizar

**Renderizar** es convertir tu guion en un archivo de video.

**Regla: primero imágenes fijas, después el video.** Revisar dos o tres cuadros lleva mucho menos que rehacer un video entero.

El video tiene 30 cuadros por segundo, así que `cuadro = segundo × 30`. Para ver el segundo 2, el 7 y el 13:

```powershell
npx remotion still MiReel out/inicio.png --frame=60
```

```powershell
npx remotion still MiReel out/medio.png --frame=210
```

```powershell
npx remotion still MiReel out/cierre.png --frame=390
```

Abrí las imágenes en `video\out\` y revisá: ortografía, que ningún texto quede cortado y que se lea bien. Cuando esté todo bien:

```powershell
npx remotion render MiReel out/MiReel.mp4
```

La primera vez que generás una imagen o un video, Remotion puede descargar un navegador que usa para dibujar los cuadros, así que tarda más.

## 11. Errores comunes

| Qué ves | Qué pasa | Cómo se resuelve |
|---|---|---|
| El término `node`, `npm` o `git` "no se reconoce" | No está instalado o la terminal está desactualizada | Cerrá y abrí PowerShell. Si sigue, instalalo (paso 3). |
| `npm` o `npx`: "la ejecución de scripts está deshabilitada en este sistema" | Windows bloquea ese tipo de archivo en PowerShell | Escribí `npm.cmd` o `npx.cmd` en lugar de `npm` o `npx`. No cambia ninguna configuración. |
| Un error de `npm` que menciona `package.json` y `ENOENT` | Estás en la carpeta equivocada | Entrá a `video` con `cd` (paso 5). |
| `destination path ... already exists` al clonar | Ya lo descargaste antes en esa carpeta | Entrá a la carpeta que ya existe. |
| `Repository not found`, o te pide iniciar sesión al clonar | La dirección está mal escrita o tu cuenta no tiene acceso al repositorio | Revisá la dirección. Si está bien, pedí acceso. |
| `Marca "..." sin configurar en src/marcas/index.ts` | El `brand` del guion no está registrado | Revisá que el nombre sea igual en el guion y en `BRANDS`. |
| Mi reel no aparece en la lista | Falta registrarlo | Revisá el `import` y la lista `REELS` en `src/reels/index.ts`. |
| `Could not find composition with ID ...` | El nombre del comando no coincide con el `id` | Copiá el `id` tal cual, respetando mayúsculas. El mismo mensaje lista los disponibles. |
| La pantalla muestra un error después de editar | Suele faltar una coma, una comilla o una llave | Leé el mensaje, que indica archivo y línea. También podés correr `npm run lint`. |
| La voz no suena o da error de archivo | El audio no está en `public/` o el nombre no coincide | En `file` va solo el nombre (`mi-voz.mp3`), sin `public/`. |
| Las letras se ven distintas o falla al cargar tipografías | Las tipografías se bajan de internet | Revisá la conexión y probá otra vez. |
| El puerto 3000 está ocupado | Ya hay un Studio abierto | Desde la misma carpeta aparece `Already running at http://localhost:3000` y no se abre otro: usá esa dirección. Desde otra carpeta aparece `Port 3000 is busy, trying another.` y arranca en `http://localhost:3001`; en mi prueba, ese segundo Studio después se cerró con `memory allocation ... failed`, así que conviene dejar uno solo abierto. |

**Rutas muy largas en Windows:** si ves `Failed to launch the browser process ... ENOENT`, puede que la ruta de la carpeta del proyecto sea muy larga (más de unos 200 caracteres en total).
En ese caso, el navegador que descarga Remotion queda en una ruta que supera el límite de 260 caracteres de Windows y no puede abrirse.
**Solución:** cloná el proyecto en una ruta corta, por ejemplo `C:\phi`, con `git clone https://github.com/santy-is-dev/phi-by-santino-nevora.git C:\phi`, y volvé a correr `npm install` dentro de `C:\phi\video`.

## Nota para Mac

La terminal se llama **Terminal** (buscala con `Cmd + Espacio`). Instalá Node.js LTS desde la misma página, con el instalador para macOS. Para Git, escribí `git --version`: si no está instalado, macOS te ofrece instalarlo. Los comandos `git`, `npm` y `npx` son los mismos; en las rutas usá `/` en lugar de `\`, y para ir a Documentos escribí `cd ~/Documents`. Para instalar Claude Code en la terminal no uses el comando de PowerShell: la app de escritorio, con su pestaña **Code**, también está para macOS. Probé el sistema en Windows. En Mac tomá estos pasos como una orientación; si algo falla, abrí un Issue en el repositorio.

---

Documentación bajo licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) (ver [LICENSE-DOCS.md](LICENSE-DOCS.md)).
