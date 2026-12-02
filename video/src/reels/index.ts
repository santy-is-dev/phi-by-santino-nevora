import type { ReelSpec } from "../sistema/types";
import { ejemplo } from "./ejemplo";
import { phiPresentacion } from "./phi-presentacion";

// Cada reel nuevo se agrega acá: aparece solo como composición en el Studio.
export const REELS: ReelSpec[] = [ejemplo, phiPresentacion];
