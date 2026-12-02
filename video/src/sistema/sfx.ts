import type { ArtKind, ReelSpec } from "./types";

// Duración (s) de cada efecto de public/sfx. Se generan con `npm run audio`.
export const SFX_DUR = {
  whoosh: 0.75, swish: 0.35, pop: 0.2, "pop-hi": 0.16, tick: 0.06, click: 0.12, marker: 0.28,
  thud: 0.7, chime: 1.5, activate: 1.3, shimmer: 1.0, key: 0.05,
} as const;
type Name = keyof typeof SFX_DUR;

// Sonidos de cada ilustración (desplazamiento en segundos desde el inicio de la escena)
const ART_SFX: Record<ArtKind, [Name, number, number][]> = {
  questions: [["pop", 0.35, 0.3], ["pop-hi", 0.6, 0.22], ["pop-hi", 0.72, 0.22], ["pop-hi", 0.84, 0.22], ["pop-hi", 0.96, 0.22]],
  answers: [["pop", 0.5, 0.3], ["tick", 1.0, 0.4], ["tick", 1.55, 0.4], ["tick", 2.1, 0.4], ["swish", 3.0, 0.3], ["pop", 3.2, 0.3], ["pop-hi", 3.5, 0.22], ["pop-hi", 3.65, 0.22]],
  community: [["pop", 0.5, 0.25], ["pop", 0.67, 0.25], ["pop", 0.84, 0.25], ["pop", 1.01, 0.25], ["pop", 1.18, 0.25], ["pop", 1.35, 0.25], ["shimmer", 1.5, 0.2]],
  avatars: [["pop-hi", 1.0, 0.25], ["pop-hi", 1.2, 0.25], ["pop-hi", 1.4, 0.25], ["pop-hi", 1.6, 0.25], ["pop-hi", 1.8, 0.25]],
  build: [["thud", 0.55, 0.3], ["thud", 0.85, 0.3], ["thud", 1.15, 0.3], ["thud", 1.45, 0.3], ["thud", 1.75, 0.3], ["thud", 2.05, 0.3]],
  chat: [["pop", 0.4, 0.3], ["pop-hi", 1.1, 0.3], ["pop", 1.6, 0.3], ["swish", 1.9, 0.3]],
};

/** [efecto, segundo, volumen, duración] — el diseño de sonido sale solo del guion */
export const buildSfx = (spec: ReelSpec): [Name, number, number, number][] => {
  const out: [Name, number, number, number][] = [];
  const add = (n: Name, at: number, vol: number) => out.push([n, Math.max(0, at), vol, SFX_DUR[n]]);
  spec.scenes.forEach((s, i) => {
    if (i > 0) add("whoosh", s.from - 0.15, 0.3); // cambio de escena
    if (s.type !== "closing" && s.art) ART_SFX[s.art].forEach(([n, o, v]) => add(n, s.from + o, v));
    if (s.type === "headline") {
      Object.values(s.highlights ?? {}).forEach((t) => add("pop-hi", t, 0.3)); // palabra clave
    } else if (s.type === "cards") {
      Object.values(s.highlights ?? {}).forEach((t) => add("pop-hi", t, 0.3));
      s.items.forEach((it) => {
        add("swish", it.at, 0.22); // sale del centro
        add("pop", it.at + 0.4, 0.22); // aterriza
      });
      if (s.badge) add("chime", s.badge.at, 0.3);
    } else {
      add("thud", s.titleAt, 0.45);
      if (s.cta) add("pop-hi", s.cta.at, 0.35);
      if (s.handle) add("chime", s.handle.at, 0.3);
      if (s.hero) add("shimmer", s.hero.at, 0.25);
    }
  });
  return out;
};
