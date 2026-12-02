import type { ReelSpec } from "../sistema/types";

// Reel de EJEMPLO (no es para publicar): sirve de molde. Copiar este archivo, cambiar textos y tiempos,
// y registrarlo en src/reels/index.ts. Sin voz: solo efectos y música.
export const ejemplo: ReelSpec = {
  id: "Ejemplo",
  brand: "nde",
  durationSec: 14,
  scenes: [
    { type: "headline", from: 0, to: 4.2, text: "Un reel animado sale de un guion.", highlights: { 3: 2.0 } },
    {
      type: "cards",
      from: 4.2,
      to: 10.2,
      text: "Tres pasos, sin tocar el diseño.",
      highlights: { 2: 5.0 },
      items: [
        { label: "Guion", sub: "Texto y escenas", at: 5.0 },
        { label: "Tiempos", sub: "Cuándo dice la voz", at: 5.5 },
        { label: "Vista previa", sub: "Antes de renderizar", at: 6.0 },
      ],
      badge: { text: "Todo animado", at: 7.6 },
    },
    {
      type: "closing",
      from: 10.2,
      to: 14,
      title: "Listo.",
      titleAt: 10.4,
      subtitle: "Texto de ejemplo",
      cta: { text: "Llamada a la acción", at: 11.4 },
      handle: { text: "@tu_usuario", at: 12.0 },
      credit: { text: "Creación de Tu Nombre", at: 12.6 },
    },
  ],
};
