import type { ReelSpec } from "../sistema/types";

// Reel de demostración de φ By Santino Nevora. Sin voz: música y efectos del sistema.
export const phiPresentacion: ReelSpec = {
  id: "PhiPresentacion",
  brand: "phi",
  durationSec: 20,
  scenes: [
    // 1) Gancho
    { type: "headline", from: 0, to: 3.8, text: "¿Y si tu próximo reel empezara por un guion?", highlights: { 8: 2.2 }, art: "questions", size: 74 },
    // 2) Qué es
    { type: "headline", from: 3.8, to: 8.0, text: "φ convierte tu guion en video animado con identidad de marca.", highlights: { 0: 4.4, 8: 5.9 }, art: "build", size: 68 },
    // 3) Para quién
    {
      type: "cards", from: 8.0, to: 12.0, text: "Para quien cuida su marca.", highlights: { 4: 9.0 },
      items: [
        { label: "Colores", sub: "Los de tu marca", at: 8.7 },
        { label: "Letras", sub: "Tus tipografías", at: 9.2 },
      ],
      badge: { text: "Con Remotion y Claude Code", at: 10.3 },
    },
    // 4) Cómo se empieza
    {
      type: "cards", from: 12.0, to: 16.2, text: "Se empieza en tres pasos.", highlights: { 3: 12.6 },
      items: [
        { label: "Marca", sub: "Colores y letras", at: 12.8 },
        { label: "Guion", sub: "Texto y tiempos", at: 13.4 },
        { label: "Vista previa", sub: "Antes de exportar", at: 14.0 },
      ],
    },
    // 5) Cierre
    {
      type: "closing", from: 16.2, to: 20, title: "Empezá por el guion.", titleAt: 16.4, titleSize: 138,
      subtitle: "φ By Santino Nevora 1.0",
      cta: { text: "Escribime por mensaje", at: 17.3 }, handle: { text: "@santy.nevora", at: 17.8 },
      credit: { text: "Creación de Santino Nevora", at: 18.2 },
    },
  ],
};
