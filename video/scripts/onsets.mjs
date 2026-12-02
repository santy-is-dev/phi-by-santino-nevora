// Mide cuándo empieza cada frase de una voz en off (silencios > 0,2 s) para completar los tiempos del guion.
// Uso: npm run onsets -- public/voz.mp3 [segundo_en_que_arranca_la_voz_en_el_video]
import { spawnSync } from "node:child_process";

const [file, startAt = "0"] = process.argv.slice(2);
if (!file) {
  console.error("Uso: npm run onsets -- public/voz.mp3 [startAt]");
  process.exit(1);
}
const r = spawnSync("npx", ["remotion", "ffmpeg", "-i", file, "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"], {
  encoding: "utf8",
  shell: true,
});
const text = `${r.stdout}\n${r.stderr}`;
const ends = [...text.matchAll(/silence_end: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
const starts = [...text.matchAll(/silence_start: ([\d.]+)/g)].map((m) => parseFloat(m[1]));
const off = parseFloat(startAt);
console.log(`Frases (segundos de la composición; voz arranca en ${off} s):`);
console.log(`  frase 1 empieza ~ ${(0 + off).toFixed(2)} (o en el primer sonido)`);
ends.forEach((t, i) => console.log(`  frase ${i + 2} empieza ~ ${(t + off).toFixed(2)}   (la anterior termina ~ ${((starts[i] ?? t) + off).toFixed(2)})`));
console.log("Las palabras sueltas se estiman dentro de cada frase: verificarlas en la vista previa.");
