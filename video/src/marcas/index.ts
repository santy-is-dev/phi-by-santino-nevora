import type { Brand } from "../sistema/brand";
import { NDE } from "./nde";
import { PHI } from "./phi";

// Marca que usa un guion que no declara `brand`.
export const DEFAULT_BRAND = "phi";

// Cada marca nueva se registra acá; la clave es el `brand` que usan los guiones.
export const BRANDS: Record<string, Brand> = {
  phi: PHI,
  nde: NDE,
};
