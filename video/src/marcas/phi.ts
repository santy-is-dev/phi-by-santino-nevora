import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import type { Brand } from "../sistema/brand";

// φ By Santino Nevora: marca por defecto del sistema.
// Reglas de uso:
// - El dorado (accent) va SOLO en acentos y texto grande: palabra clave, subrayado, isotipo, usuario.
// - El texto chico va en marfil (neutral) o en textSoft (#9AA0AA, 6,8:1 sobre el fondo). Nunca en dorado.
const playfair = loadPlayfair("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily;
const poppins = loadPoppins("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }).fontFamily;

// La φ de los textos no sale de una tipografía: usa el mismo trazo (asta recta) que el isotipo.
// Si se cambia el dibujo en public/logos/phi-isotipo.svg, copiar acá los dos paths.
const PHI_GLYPH = {
  viewBox: "20 30 60 104",
  width: 0.506,
  height: 0.878,
  drop: 0.177, // el cuenco apoya en la línea de base y mide la altura de las minúsculas
  paths: [
    "M50 49C67 49 80 63 80 81S67 113 50 113S20 99 20 81S33 49 50 49ZM50 53C39 53 31 65 31 81S39 109 50 109S69 97 69 81S61 53 50 53Z",
    "M46 30H54V129.5C54 131 56 131.8 60 132V134H40V132C44 131.8 46 131 46 129.5V34.5C46 33 44 32.2 40 32V30Z",
  ],
};

export const PHI: Brand = {
  id: "phi",
  name: "φ By Santino Nevora",
  primary: "#15171C", // fondo
  accent: "#D9A93F", // dorado
  neutral: "#F4F1EA", // marfil
  neutralDark: "#D6D2C8",
  bgDark: "#0D0F12",
  bgLight: "#23262D",
  textSoft: "#9AA0AA", // texto secundario y chico
  white: "#FFFFFF",
  creditColor: "#F4F1EA", // marfil (regla de texto chico)
  display: playfair,
  body: poppins,
  displayWeight: 700,
  glyphs: { "φ": PHI_GLYPH },
  numberVariant: "lining-nums",
  // Formas doradas del fondo: tenues, solo en la parte baja (lejos del título) y sin pisar el isotipo.
  accentShapes: { opacity: 0.22, minY: 1200, maxX: 880 },
  // Letra φ en un rectángulo 1 : 1,618. SVG propio, dorado sobre transparente.
  isotipo: { file: "logos/phi-isotipo.svg", w: 84, h: 136 },
};
