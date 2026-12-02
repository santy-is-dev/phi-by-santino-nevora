// Extrae cuadros de un reel de referencia para que el modelo "vea" el estilo sin gastar tokens de más.
// Uso (desde video/): npm run frames -- ../referencias/mi-ref/video.mp4 [cantidad=8]
import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const [file, nArg = "8"] = process.argv.slice(2);
if (!file || !existsSync(file)) {
  console.error("Uso: npm run frames -- <ruta al video> [cantidad]. No encontré el archivo.");
  process.exit(1);
}
const n = Math.max(3, Math.min(12, parseInt(nArg, 10) || 8));
const run = (args) => spawnSync("npx", ["remotion", ...args.map((a) => `"${a}"`)], { encoding: "utf8", shell: true });

const info = run(["ffprobe", file]);
const text = `${info.stdout}\n${info.stderr}`;
const dur = (() => {
  const m = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  return m ? +m[1] * 3600 + +m[2] * 60 + parseFloat(m[3]) : 0;
})();
const video = text.match(/Video: .*?, (\d+x\d+)/)?.[1];
const fps = text.match(/(\d+(?:\.\d+)?) fps/)?.[1];
console.log(`Duración: ${dur.toFixed(1)} s · Resolución: ${video ?? "?"} · fps: ${fps ?? "?"} · Audio: ${/Audio:/.test(text) ? "sí" : "no"}`);

const out = join(dirname(resolve(file)), "frames");
mkdirSync(out, { recursive: true });
for (let i = 0; i < n; i++) {
  const t = (dur * (i + 0.5)) / n;
  const dest = join(out, `f${String(i + 1).padStart(2, "0")}_${t.toFixed(1)}s.jpg`);
  run(["ffmpeg", "-y", "-ss", t.toFixed(2), "-i", file, "-frames:v", "1", "-vf", "scale=540:-2", "-q:v", "4", dest]);
  console.log(`  cuadro ${i + 1}/${n} a los ${t.toFixed(1)} s`);
}
console.log(`Cuadros en: ${out}`);

const au = run(["ffmpeg", "-i", file, "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"]);
const cuts = [...`${au.stdout}\n${au.stderr}`.matchAll(/silence_end: ([\d.]+)/g)].map((m) => parseFloat(m[1]).toFixed(1));
if (cuts.length) console.log(`Frases/pausas de la voz (inicios aprox.): ${cuts.join(", ")} s`);
