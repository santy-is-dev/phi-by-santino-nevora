import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { W, H } from "./theme";
import { rgba, shade, useBrand, withGlyphs } from "./brand";

// ───────────────────────── Fondo: gradiente que se desplaza lento ─────────────────────────
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBrand();
  const angle = 150 + Math.sin(f / 140) * 18;
  const ox = 50 + Math.sin(f / 170) * 28;
  const oy = 78 + Math.cos(f / 200) * 12;
  const gx = 25 + Math.cos(f / 190) * 25;
  const gy = 18 + Math.sin(f / 150) * 10;
  return (
    <AbsoluteFill
      style={{
        background: [
          `radial-gradient(900px 900px at ${ox}% ${oy}%, ${rgba(b.glow ?? b.accent, 0.22)}, transparent 70%)`,
          `radial-gradient(1000px 1000px at ${gx}% ${gy}%, ${rgba(b.neutral, 0.1)}, transparent 70%)`,
          `linear-gradient(${angle}deg, ${b.bgDark} 0%, ${b.primary} 45%, ${b.bgLight ?? shade(b.primary, 0.12)} 100%)`,
        ].join(","),
      }}
    />
  );
};

// ───────────────────────── Formas geométricas flotando (parallax) ─────────────────────────
type Kind = "circle" | "ring" | "square" | "triangle" | "plus" | "dots";
const KINDS: Kind[] = ["ring", "square", "circle", "triangle", "plus", "dots", "ring", "square", "plus", "circle", "triangle", "dots"];

const ShapeSvg: React.FC<{ kind: Kind; size: number; color: string }> = ({ kind, size, color }) => {
  const p = { fill: "none", stroke: color, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      {kind === "circle" && <circle cx="50" cy="50" r="44" fill={color} stroke="none" />}
      {kind === "ring" && <circle cx="50" cy="50" r="42" {...p} />}
      {kind === "square" && <rect x="10" y="10" width="80" height="80" rx="16" {...p} />}
      {kind === "triangle" && <path d="M50 8 L92 86 L8 86 Z" {...p} />}
      {kind === "plus" && <path d="M50 10v80M10 50h80" {...p} strokeWidth={9} />}
      {kind === "dots" &&
        [20, 50, 80].flatMap((x) => [20, 50, 80].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={color} stroke="none" />))}
    </svg>
  );
};

export const FloatingShapes: React.FC<{ count?: number }> = ({ count = 12 }) => {
  const f = useCurrentFrame();
  const brand = useBrand();
  const { neutral: GRAY, white: WHITE } = brand;
  const ORANGE = brand.glow ?? brand.accent;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const r = (k: string) => random(`shape-${i}-${k}`);
        const depth = 0.4 + r("d") * 1.2; // más profundidad = más grande, más rápido, más nítido
        const size = 70 + depth * 90;
        const baseX = r("x") * W;
        const baseY = r("y") * H;
        const ph = r("p") * Math.PI * 2;
        let x = baseX + Math.sin(f / (70 + r("sx") * 60) + ph) * 55 * depth;
        const y = baseY + Math.cos(f / (80 + r("sy") * 70) + ph) * 70 * depth - f * 0.25 * depth;
        let wrapY = ((y % (H + 300)) + (H + 300)) % (H + 300) - 150;
        const rot = f * (r("r") - 0.5) * 0.9 + r("o") * 360;
        const kind = KINDS[i % KINDS.length];
        const orange = i % 4 === 1;
        const color = orange ? ORANGE : i % 3 === 0 ? GRAY : WHITE;
        let alpha = orange ? 0.55 : 0.10 + depth * 0.07;
        const zone = orange ? brand.accentShapes : undefined;
        if (zone) {
          // La forma circula solo por debajo de minY y se desvanece antes de llegar a ese borde
          const low = zone.minY + size / 2;
          const span = H + 150 - low;
          wrapY = low + ((((y - low) % span) + span) % span);
          alpha = zone.opacity * Math.min(1, (wrapY - low) / 150);
          x = size / 2 + (x / W) * (zone.maxX - size); // comprime el recorrido horizontal hasta maxX
        }
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x - size / 2, top: wrapY - size / 2, opacity: alpha,
              transform: `rotate(${rot}deg)`,
            }}
          >
            <ShapeSvg kind={kind} size={size} color={color} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ───────────────────────── Grano leve ─────────────────────────
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  // Ruido fijo (se calcula una sola vez); el "temblor" es solo un desplazamiento cada 2 cuadros
  const step = Math.floor(f / 2);
  const dx = Math.floor(random(`gx-${step % 12}`) * 120);
  const dy = Math.floor(random(`gy-${step % 12}`) * 120);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.07, overflow: "hidden" }}>
      <svg width={W + 120} height={H + 120} style={{ position: "absolute", left: -dx, top: -dy }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed={3} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W + 120} height={H + 120} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

// ───────────────────────── Cámara: empuje lento ─────────────────────────
export const Camera: React.FC<{ children: React.ReactNode; keys: number[]; scales: number[] }> = ({
  children, keys, scales,
}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, keys, scales, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>
  );
};

// ───────────────────────── Texto palabra por palabra con máscara ─────────────────────────
// `highlights`: índice de palabra → frame (local) en el que la voz la dice; se resalta (naranja + escala).
export const MaskText: React.FC<{
  text: string;
  size?: number;
  startFrame?: number;
  stagger?: number;
  highlights?: Record<number, number>;
  top?: number;
  height?: number;
  color?: string;
}> = ({ text, size = 66, startFrame = 0, stagger = 3, highlights = {}, top = 270, height = 230, color: colorProp }) => {
  const f = useCurrentFrame();
  const brand = useBrand();
  const color = colorProp ?? brand.white;
  const ORANGE = brand.accent;
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div
      style={{
        position: "absolute", top, left: 80, right: 80, height, display: "flex", flexWrap: "wrap",
        alignItems: "center", justifyContent: "center", alignContent: "center", gap: "0 0.36em",
        fontFamily: brand.display, fontWeight: brand.displayWeight, fontSize: size, lineHeight: 1.18, textAlign: "center",
      }}
    >
      {words.map((w, i) => {
        // Entrada con ligero rebote
        const enter = spring({ frame: f - (startFrame + i * stagger), fps, config: { damping: 11, stiffness: 140, mass: 0.7 } });
        const hl = highlights[i] !== undefined
          ? spring({ frame: f - highlights[i], fps, config: { damping: 9, stiffness: 170, mass: 0.6 } })
          : 0;
        const scale = 1 + 0.09 * Math.sin(Math.min(1, hl) * Math.PI) + 0.04 * Math.min(1, hl);
        return (
          <span key={i} style={{ display: "inline-block", transform: `scale(${scale})`, transformOrigin: "50% 80%" }}>
            <span style={{ display: "inline-block", overflow: "hidden", padding: "0.14em 0.04em", margin: "-0.14em -0.04em", verticalAlign: "top" }}>
              <span
                style={{
                  display: "inline-block", transform: `translateY(${(1 - enter) * 115}%) rotate(${(1 - enter) * 5}deg)`,
                  color: hl > 0.02 ? mix(color, ORANGE, Math.min(1, hl)) : color,
                }}
              >
                {withGlyphs(brand, w)}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
};

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

// ───────────────────────── Hojas fantasma al fondo del documento (profundidad) ─────────────────────────
export const GhostSheets: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const GRAY = useBrand().neutral;
  const enter = spring({ frame: f - 6, fps, config: { damping: 20 } });
  const fade = interpolate(f, [150, 200], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const layers = [
    { dx: -70, dy: 30, rot: -6, a: 0.35, sp: 90, depth: 0.6 },
    { dx: 80, dy: 50, rot: 5, a: 0.22, sp: 120, depth: 1.2 },
  ];
  if (fade <= 0) return null;
  return (
    <>
      {layers.map((l, i) => (
        <div
          key={i}
          style={{
            position: "absolute", left: 180 + l.dx * enter + Math.sin(f / l.sp + i) * 18 * l.depth,
            top: 610 + l.dy * enter + Math.cos(f / (l.sp + 30)) * 14 * l.depth, width: 720, height: 800,
            borderRadius: 20, background: GRAY, opacity: l.a * enter * fade,
            transform: `rotate(${l.rot * enter + Math.sin(f / (l.sp + 40)) * 1.2}deg) scale(${0.96})`,
            boxShadow: "0 30px 60px rgba(0,0,0,0.25)",
          }}
        />
      ))}
    </>
  );
};

// ───────────────────────── Inclinación 3D suave para el documento ─────────────────────────
export const Float3D: React.FC<{ children: React.ReactNode; offset?: number }> = ({ children, offset = 0 }) => {
  const f = useCurrentFrame() + offset;
  const ry = Math.sin(f / 55) * 7;
  const rx = Math.cos(f / 70) * 3.5;
  const ty = Math.sin(f / 45) * 14;
  return (
    <AbsoluteFill style={{ perspective: 1600 }}>
      <AbsoluteFill style={{ transform: `translateY(${ty}px) rotateY(${ry}deg) rotateX(${rx}deg)`, transformStyle: "preserve-3d" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
