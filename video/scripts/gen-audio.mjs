// Genera los efectos de sonido y la música de fondo (sintetizados, 100 % originales) en public/sfx
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sfx");
mkdirSync(OUT, { recursive: true });

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const buf = (d) => new Float32Array(Math.floor(d * SR));
const TAU = Math.PI * 2;

function save(name, data, peak = 0.9) {
  let m = 0;
  for (const v of data) m = Math.max(m, Math.abs(v));
  const g = m > 0 ? peak / m : 1;
  const pcm = Buffer.alloc(44 + data.length * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + data.length * 2, 4); pcm.write("WAVE", 8);
  pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write("data", 36); pcm.writeUInt32LE(data.length * 2, 40);
  for (let i = 0; i < data.length; i++) pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, data[i] * g)) * 32767), 44 + i * 2);
  writeFileSync(join(OUT, name + ".wav"), pcm);
}

// filtro de estado variable (pasabanda)
function bandpassNoise(d, f0, f1, q, env) {
  const o = buf(d);
  let low = 0, band = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / o.length;
    const f = f0 * Math.pow(f1 / f0, t);
    const k = 2 * Math.sin(Math.PI * Math.min(0.45, f / SR));
    const x = rnd();
    low += k * band;
    const high = x - low - band / q;
    band += k * high;
    o[i] = band * env(t);
  }
  return o;
}
const mix = (a, b, at = 0, gain = 1) => {
  const o = new Float32Array(Math.max(a.length, Math.floor(at * SR) + b.length));
  o.set(a);
  for (let i = 0; i < b.length; i++) o[i + Math.floor(at * SR)] += b[i] * gain;
  return o;
};
const sine = (d, fn, env, amp = 1) => {
  const o = buf(d);
  let ph = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / SR;
    ph += (TAU * fn(t, i / o.length)) / SR;
    o[i] = Math.sin(ph) * env(t, i / o.length) * amp;
  }
  return o;
};

// whoosh: ruido que barre hacia arriba
save("whoosh", bandpassNoise(0.75, 350, 3200, 1.6, (t) => Math.pow(Math.sin(Math.PI * t), 1.6)));
// whoosh corto
save("swish", bandpassNoise(0.35, 900, 5000, 1.4, (t) => Math.pow(Math.sin(Math.PI * t), 1.3)));
// pop: gota que cae de tono
save("pop", sine(0.2, (t) => 620 * Math.exp(-t * 9) + 240, (t) => Math.exp(-t * 20)));
// pop agudo
save("pop-hi", sine(0.16, (t) => 980 * Math.exp(-t * 10) + 420, (t) => Math.exp(-t * 24)));
// tick de guía
save("tick", mix(sine(0.06, () => 2100, (t) => Math.exp(-t * 90)), bandpassNoise(0.03, 3000, 5000, 2, (t) => 1 - t), 0, 0.4));
// click de interruptor
save("click", mix(sine(0.1, () => 1300, (t) => Math.exp(-t * 70)), sine(0.12, () => 160, (t) => Math.exp(-t * 40)), 0, 0.7));
// marcador resaltando
save("marker", bandpassNoise(0.28, 2200, 3200, 3, (t) => Math.sin(Math.PI * t)).map((v, i) => v * (0.6 + 0.4 * Math.sin(i / 55))));
// golpe suave grave
save("thud", mix(sine(0.7, (t) => 130 * Math.exp(-t * 6) + 42, (t) => Math.exp(-t * 7)), bandpassNoise(0.2, 200, 500, 1, (t) => Math.exp(-t * 12)), 0, 0.5));
// campanita (dos notas)
{
  const note = (f, d) => {
    let o = sine(d, () => f, (t) => Math.exp(-t * 3.2));
    o = mix(o, sine(d, () => f * 2.0, (t) => Math.exp(-t * 5)), 0, 0.35);
    o = mix(o, sine(d, () => f * 3.01, (t) => Math.exp(-t * 8)), 0, 0.15);
    return o;
  };
  save("chime", mix(note(880, 1.3), note(1318.5, 1.3), 0.11));
}
// activación: barrido que sube + brillo
{
  const up = sine(0.9, (t, p) => 260 * Math.pow(7, p), (t, p) => Math.sin(Math.PI * Math.min(1, p * 1.1)) * 0.8);
  const spark = bandpassNoise(0.9, 4000, 9000, 2, (t) => Math.pow(t, 2) * Math.exp(-(t - 0.6) * (t > 0.6 ? 6 : 0)));
  save("activate", mix(mix(up, spark, 0, 0.5), sine(0.8, () => 1568, (t) => Math.exp(-t * 4), 0.5), 0.45));
}
// brillo/shimmer
save("shimmer", bandpassNoise(1.0, 5000, 9000, 2.5, (t) => Math.sin(Math.PI * t) * 0.8).map((v, i) => v * (0.7 + 0.3 * Math.sin(i / 30))));
// tecla de máquina (letras del logo)
save("key", mix(sine(0.05, () => 700, (t) => Math.exp(-t * 80)), bandpassNoise(0.04, 1500, 3500, 1.5, (t) => 1 - t), 0, 0.5));

// ── Música: colchón suave + notas sueltas, ~25 s, acordes Am–F–C–G ──
{
  const D = 25;
  const o = buf(D);
  const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]];
  const BAR = 4;
  for (let bar = 0; bar * BAR < D + 1; bar++) {
    const ch = chords[bar % 4];
    for (const [k, m] of ch.entries()) {
      for (const det of [-0.12, 0.12]) {
        const f = midi(m) * Math.pow(2, det / 12);
        const start = bar * BAR - 0.8;
        for (let i = Math.max(0, Math.floor(start * SR)); i < Math.min(o.length, Math.floor((start + BAR + 1.6) * SR)); i++) {
          const t = i / SR - start;
          const env = Math.min(1, t / 1.2) * Math.min(1, (BAR + 1.6 - t) / 1.2);
          const ph = TAU * f * (i / SR);
          o[i] += (Math.sin(ph) + 0.3 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph)) * env * 0.05 * (k === 0 ? 1.3 : 1);
        }
      }
    }
    // notas sueltas suaves (corchea cada 0,6 s)
    for (let n = 0; n < 6; n++) {
      const m = ch[(n * 2 + bar) % 4] + 12;
      const st = bar * BAR + n * 0.6 + 0.3;
      const f = midi(m);
      for (let i = Math.floor(st * SR); i < Math.min(o.length, Math.floor((st + 1.4) * SR)); i++) {
        const t = i / SR - st;
        o[i] += Math.sin(TAU * f * t) * Math.exp(-t * 3.5) * (1 - Math.exp(-t * 80)) * 0.07;
      }
    }
  }
  // suavizado (pasabajos) y fundidos
  let y = 0;
  for (let i = 0; i < o.length; i++) {
    y += 0.25 * (o[i] - y);
    const t = i / SR;
    o[i] = y * Math.min(1, t / 1.5) * Math.min(1, (D - t) / 2.2);
  }
  save("music", o, 0.8);
}
console.log("listo:", OUT);
