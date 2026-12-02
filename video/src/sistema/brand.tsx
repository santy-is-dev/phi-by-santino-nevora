import React, { createContext, useContext } from "react";

// ───────────── Marca (tipo) ─────────────
// Solo motor: los datos de cada marca viven en src/marcas/.
export type Brand = {
  id: string;
  name: string;
  primary: string; // dominante (fondo)
  accent: string; // acento / resaltado
  neutral: string; // terciario claro (hojas, tarjetas)
  neutralDark: string; // barras y detalles sobre el neutro
  bgDark: string; // extremo oscuro del degradado de fondo
  bgLight?: string; // extremo claro (si falta se deriva del primario)
  glow?: string; // color del brillo y formas translúcidas del fondo (si falta, el acento)
  white: string;
  textSoft?: string; // texto secundario/chico sobre el fondo (si falta, blanco)
  creditColor?: string; // color del crédito del cierre (si falta, blanco)
  display: string; // fuente de títulos
  body: string; // fuente de apoyo
  displayWeight: number;
  handle?: string;
  credit?: string;
  isotipo?: { file: string; w: number; h: number; chip?: boolean; halo?: boolean }; // se muestra abajo a la derecha, sin recolorear ni sombra
  glyphs?: Record<string, Glyph>; // caracteres que se dibujan con trazo propio en lugar de la tipografía
  numberVariant?: "lining-nums"; // forma de los números de las tarjetas (si falta, la de la tipografía)
  accentShapes?: { opacity: number; minY: number; maxX: number }; // formas de fondo en color de acento: opacidad y zona donde circulan
};

export type Glyph = {
  viewBox: string;
  width: number; // en em
  height: number; // en em
  drop: number; // em que baja de la línea de base
  paths: string[]; // se rellenan con el color del texto (regla evenodd)
};

/** Reemplaza en un texto los caracteres que la marca dibuja con trazo propio. */
export const withGlyphs = (brand: Brand, text: string): React.ReactNode => {
  const glyphs = brand.glyphs;
  if (!glyphs) return text;
  const chars = Array.from(text);
  if (!chars.some((c) => glyphs[c])) return text;
  return chars.map((c, i) => {
    const g = glyphs[c];
    if (!g) return c;
    return (
      <svg
        key={i}
        role="img"
        aria-label={c}
        viewBox={g.viewBox}
        fill="currentColor"
        style={{ display: "inline-block", width: `${g.width}em`, height: `${g.height}em`, verticalAlign: `${-g.drop}em`, margin: "0 0.03em" }}
      >
        {g.paths.map((d, k) => (
          <path key={k} d={d} fillRule="evenodd" />
        ))}
      </svg>
    );
  });
};

// ───────────── Contexto ─────────────
const BrandContext = createContext<Brand | null>(null);
export const BrandProvider: React.FC<{ brand: Brand; children: React.ReactNode }> = ({ brand, children }) => (
  <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>
);
export const useBrand = () => {
  const brand = useContext(BrandContext);
  if (!brand) throw new Error("useBrand() necesita un <BrandProvider> por encima.");
  return brand;
};

// ───────────── Colores derivados ─────────────
const toRgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const rgba = (c: string, a: number) => `rgba(${toRgb(c).join(",")},${a})`;
/** t>0 aclara hacia blanco, t<0 oscurece hacia negro */
export const shade = (c: string, t: number) =>
  `rgb(${toRgb(c)
    .map((v) => Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t)))
    .join(",")})`;
