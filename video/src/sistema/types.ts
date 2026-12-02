// Todo reel del sistema se describe con un ReelSpec: texto + tiempos. El código de diseño no se toca.
// Los tiempos son segundos de la composición (si la voz arranca en 1 s, tiempo = tiempo de audio + 1).

export type ArtKind = "questions" | "answers" | "community" | "avatars" | "build" | "chat";

export type Highlights = Record<number, number>; // índice de palabra → segundo en que la voz la dice

export type Scene =
  | {
      type: "headline"; // titular grande, palabra por palabra
      from: number;
      to: number;
      text: string;
      highlights?: Highlights;
      size?: number;
      stagger?: number;
      art?: ArtKind; // ilustración animada debajo del titular
    }
  | {
      type: "cards"; // 2 a 4 paneles 3D que entran con la voz
      from: number;
      to: number;
      text: string;
      highlights?: Highlights;
      items: { label: string; sub?: string; at: number; logo?: { file: string; ratio: number } }[];
      badge?: { text: string; at: number };
      art?: ArtKind;
    }
  | {
      type: "closing"; // título + CTA + usuario + crédito
      from: number;
      to: number;
      title: string;
      titleAt: number;
      titleSize?: number;
      subtitle?: string;
      cta?: { text: string; at: number };
      handle?: { text: string; at: number };
      credit?: { text: string; at: number };
      hero?: { file: string; w: number; h: number; at: number }; // imagen grande (ej. isotipo) bajo el texto
    };

export type ReelSpec = {
  id: string;
  brand?: string; // id registrado en src/marcas/index.ts; si falta, DEFAULT_BRAND
  durationSec: number;
  voice?: { file: string; startAt: number; durationSec: number }; // archivo dentro de public/
  music?: boolean; // por defecto sí
  scenes: Scene[];
};
