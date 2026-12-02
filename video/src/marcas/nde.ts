import { loadFont as loadGelasio } from "@remotion/google-fonts/Gelasio";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import type { Brand } from "../sistema/brand";

// Marca de ejemplo ya cargada. Para la tuya, copiá este archivo y cambiá los valores.
const gelasio = loadGelasio("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const poppins = loadPoppins("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }).fontFamily;

export const NDE: Brand = {
  id: "nde",
  name: "NDE",
  primary: "#1B2A49", // tinta
  accent: "#E07B45", // cobre claro: solo acentos y texto grande (4,8:1)
  neutral: "#EDF0F6", // tinte
  neutralDark: "#D5D8DD",
  bgDark: "#131D33",
  bgLight: "#3D4A64",
  textSoft: "#8FA6D6", // azul claro: texto secundario y chico sobre tinta (5,8:1)
  white: "#FFFFFF",
  display: gelasio,
  body: poppins,
  displayWeight: 700,
  handle: "@tu_usuario",
  credit: "Creación de Tu Nombre",
};
