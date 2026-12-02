import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { rgba, useBrand } from "./brand";
import { FPS } from "./theme";
import type { ArtKind } from "./types";

// Ilustraciones animadas originales (formas planas con los colores de la marca). Sin personas reales:
// las figuras humanas son siluetas abstractas. Cada una arranca en `from` (seg. de la composición).
const sec = (s: number) => Math.round(s * FPS);

const useAt = (from: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (t: number, damping = 11, stiffness = 130) =>
    spring({ frame: f - sec(t - from), fps, config: { damping, stiffness, mass: 0.7 } });
  return { f, pop, local: (t: number) => f - sec(t - from) };
};

const Avatar: React.FC<{ size: number; fill: string; stroke?: string }> = ({ size, fill, stroke }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="34" r="20" fill={fill} stroke={stroke} strokeWidth="3" />
    <path d="M12 96 C12 62 88 62 88 96 Z" fill={fill} stroke={stroke} strokeWidth="3" />
  </svg>
);

// ── Globos de pregunta: uno grande y varios satélites que rebotan ──
const Questions: React.FC<{ from: number; delay?: number }> = ({ from, delay = 0 }) => {
  const b = useBrand();
  const { f, pop } = useAt(from);
  const t0 = from + 0.2 + delay;
  const main = pop(t0, 9, 110);
  const sats = [
    { x: 250, y: 930, c: b.accent, r: 56 },
    { x: 840, y: 900, c: b.white, r: 48 },
    { x: 190, y: 1290, c: b.white, r: 44 },
    { x: 890, y: 1290, c: b.accent, r: 60 },
    { x: 400, y: 1500, c: b.accent, r: 40 },
    { x: 690, y: 1490, c: b.white, r: 50 },
  ];
  return (
    <>
      {sats.map((s, i) => {
        const p = pop(t0 + 0.25 + i * 0.12);
        const bob = Math.sin(f / 28 + i * 1.3) * 10;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: s.x - s.r, top: s.y - s.r + bob, width: s.r * 2, height: s.r * 2, borderRadius: "50%",
              background: s.c, display: "flex", alignItems: "center", justifyContent: "center", color: b.primary,
              fontFamily: b.display, fontWeight: 800, fontSize: s.r * 1.3, opacity: Math.min(1, p), transform: `scale(${p})`,
              boxShadow: "0 12px 24px rgba(0,0,0,0.22)",
            }}
          >
            ?
          </div>
        );
      })}
      <div
        style={{
          position: "absolute", left: 540 - 220, top: 1120 - 160 + Math.sin(f / 36) * 8, width: 440, height: 320, borderRadius: 70,
          background: b.neutral, display: "flex", alignItems: "center", justifyContent: "center", color: b.primary,
          fontFamily: b.display, fontWeight: 800, fontSize: 250, opacity: Math.min(1, main), transform: `scale(${main}) rotate(${(1 - main) * -10}deg)`,
          boxShadow: "0 30px 50px rgba(0,0,0,0.3)",
        }}
      >
        ?
        <div
          style={{
            position: "absolute", left: 80, bottom: -46, width: 0, height: 0, borderStyle: "solid", borderWidth: "56px 50px 0 0",
            borderColor: `${b.neutral} transparent transparent transparent`,
          }}
        />
      </div>
    </>
  );
};

// ── Pizarra con respuestas tildadas; después la pregunta toma su lugar ──
const Answers: React.FC<{ from: number }> = ({ from }) => {
  const b = useBrand();
  const { f, pop, local } = useAt(from);
  const enter = pop(from + 0.4, 14, 90);
  const swap = interpolate(local(from + 3.0), [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <div
        style={{
          position: "absolute", left: 540 - 330, top: 960 + Math.sin(f / 40) * 8, width: 660, height: 440, borderRadius: 34, background: b.neutral,
          opacity: Math.min(1, enter) * (1 - swap * 0.9), transform: `scale(${(0.8 + 0.2 * enter) * (1 - swap * 0.25)}) rotate(${-2 + swap * -6}deg)`,
          boxShadow: "0 30px 50px rgba(0,0,0,0.3)", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 18, background: b.accent }} />
        {[0, 1, 2].map((i) => {
          const p = pop(from + 0.9 + i * 0.55, 10, 150);
          const bar = interpolate(local(from + 1.0 + i * 0.55), [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ position: "absolute", left: 48, top: 70 + i * 110, display: "flex", alignItems: "center", gap: 26 }}>
              <div
                style={{
                  width: 70, height: 70, borderRadius: 35, background: b.accent, display: "flex", alignItems: "center", justifyContent: "center",
                  transform: `scale(${p})`,
                }}
              >
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke={b.primary} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              </div>
              <div style={{ width: [360, 300, 400][i] * bar, height: 22, borderRadius: 11, background: b.neutralDark }} />
            </div>
          );
        })}
      </div>
      {swap > 0 ? (
        <div style={{ opacity: swap }}>
          <Questions from={from} delay={3.0 - 0.2} />
        </div>
      ) : null}
    </>
  );
};

// ── Comunidad: siluetas en anillo que se conectan alrededor de un sol ──
const Community: React.FC<{ from: number }> = ({ from }) => {
  const b = useBrand();
  const { f, pop, local } = useAt(from);
  const R = 300;
  const CX = 540;
  const CY = 1130;
  const fills = [b.neutral, b.accent, b.white, b.neutral, b.accent, b.white];
  const pts = fills.map((_, k) => {
    const a = (-90 + k * 60) * (Math.PI / 180);
    return { x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R * 0.9 };
  });
  const lines = interpolate(local(from + 1.4), [0, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sun = pop(from + 0.9, 9, 100);
  return (
    <>
      <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
        {pts.map((p, k) => {
          const q = pts[(k + 1) % pts.length];
          return (
            <g key={k}>
              <line x1={p.x} y1={p.y} x2={CX} y2={CY} stroke={b.white} strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round"
                strokeDasharray="900" strokeDashoffset={900 * (1 - lines)} />
              <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={b.white} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round"
                strokeDasharray="900" strokeDashoffset={900 * (1 - lines)} />
            </g>
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute", left: CX - 80, top: CY - 80 + Math.sin(f / 30) * 6, width: 160, height: 160, borderRadius: 80, background: b.accent,
          opacity: Math.min(1, sun), transform: `scale(${sun * (1 + 0.04 * Math.sin(f / 9))})`, boxShadow: `0 0 70px ${rgba(b.accent, 0.7)}`,
        }}
      />
      {pts.map((p, k) => {
        const s = pop(from + 0.4 + k * 0.17, 10, 140);
        return (
          <div
            key={k}
            style={{
              position: "absolute", left: p.x - 70, top: p.y - 70 + Math.sin(f / 30 + k) * 8, width: 140, height: 140, borderRadius: 70,
              background: rgba(b.primary, 0.9), border: `5px solid ${b.white}`, overflow: "hidden", opacity: Math.min(1, s), transform: `scale(${s})`,
              display: "flex", alignItems: "flex-end", justifyContent: "center",
            }}
          >
            <Avatar size={118} fill={fills[k]} />
          </div>
        );
      })}
    </>
  );
};

// ── Fila de siluetas (estudiantes y docentes) ──
const Avatars: React.FC<{ from: number }> = ({ from }) => {
  const b = useBrand();
  const { f, pop } = useAt(from);
  const fills = [b.neutral, b.accent, b.white, b.accent, b.neutral];
  return (
    <>
      {fills.map((c, i) => {
        const s = pop(from + 1.0 + i * 0.2, 10, 140);
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: 540 + (i - 2) * 190 - 75, top: 1330 + Math.sin(f / 30 + i) * 8, width: 150, height: 150, borderRadius: 75,
              background: rgba(b.white, 0.14), border: `5px solid ${b.white}`, overflow: "hidden", display: "flex", alignItems: "flex-end",
              justifyContent: "center", opacity: Math.min(1, s), transform: `scale(${s})`,
            }}
          >
            <Avatar size={128} fill={c} />
          </div>
        );
      })}
    </>
  );
};

// ── Bloques que caen y se apilan: "las estamos construyendo" ──
const Build: React.FC<{ from: number }> = ({ from }) => {
  const b = useBrand();
  const { f, pop } = useAt(from);
  const blocks = [
    { x: 350, y: 1450, c: b.neutral }, { x: 540, y: 1450, c: b.accent }, { x: 730, y: 1450, c: b.white },
    { x: 445, y: 1330, c: b.accent }, { x: 635, y: 1330, c: b.neutral },
    { x: 540, y: 1210, c: b.white },
  ];
  return (
    <>
      {blocks.map((k, i) => {
        const s = pop(from + 0.3 + i * 0.3, 8, 110);
        const sway = i === 5 ? Math.sin(f / 18) * 3 : 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: k.x - 85, top: k.y - 55 - (1 - s) * 700, width: 170, height: 110, borderRadius: 20, background: k.c,
              opacity: Math.min(1, s * 3), transform: `rotate(${(1 - s) * (i % 2 ? 18 : -18) + sway}deg)`,
              boxShadow: "0 14px 24px rgba(0,0,0,0.28)", border: `4px solid ${rgba(b.primary, 0.18)}`,
            }}
          />
        );
      })}
    </>
  );
};

// ── Mensajes que llegan y un avión de papel ──
const Chat: React.FC<{ from: number }> = ({ from }) => {
  const b = useBrand();
  const { f, pop, local } = useAt(from);
  const bub = (x: number, y: number, w: number, bg: string, t: number, bars: number[], right = false) => {
    const s = pop(t, 12, 120);
    return (
      <div
        style={{
          position: "absolute", left: x, top: y + Math.sin(f / 34 + t) * 6, width: w, height: 150, borderRadius: 44, background: bg,
          opacity: Math.min(1, s), transform: `scale(${s})`, transformOrigin: right ? "100% 100%" : "0% 100%",
          boxShadow: "0 18px 30px rgba(0,0,0,0.25)", padding: "34px 40px", display: "flex", flexDirection: "column", gap: 20,
        }}
      >
        {bars.map((w2, i) => (
          <div key={i} style={{ width: w2, height: 18, borderRadius: 9, background: bg === b.accent ? rgba(b.primary, 0.75) : b.neutralDark }} />
        ))}
      </div>
    );
  };
  const typing = pop(from + 0.3);
  const planeT = interpolate(local(from + 1.8), [0, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const px = 160 + planeT * 760;
  const py = 1500 - Math.sin(planeT * Math.PI) * 220 - planeT * 520;
  return (
    <>
      {bub(110, 840, 560, b.neutral, from + 0.3, [380, 260])}
      <div
        style={{
          position: "absolute", left: 130, top: 1010, display: "flex", gap: 12, opacity: Math.min(1, typing) * (1 - interpolate(local(from + 1.2), [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
        }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: b.white, transform: `translateY(${Math.sin(f / 5 + i) * 6}px)` }} />
        ))}
      </div>
      {bub(430, 1060, 540, b.accent, from + 1.0, [360, 420], true)}
      {bub(110, 1280, 480, b.neutral, from + 1.5, [330, 200])}
      <svg
        width="120" height="120" viewBox="0 0 24 24"
        style={{ position: "absolute", left: px - 60, top: py - 60, opacity: planeT > 0 ? 1 : 0, transform: `rotate(${-18 + planeT * 40}deg)` }}
      >
        <path d="M2 11.5L22 3l-6.5 18-3.5-7.5L2 11.5z" fill={b.white} />
        <path d="M12 13.5L22 3" stroke={b.primary} strokeWidth="1.2" fill="none" />
      </svg>
    </>
  );
};

export const Art: React.FC<{ kind: ArtKind; from: number }> = ({ kind, from }) =>
  kind === "questions" ? <Questions from={from} />
  : kind === "answers" ? <Answers from={from} />
  : kind === "community" ? <Community from={from} />
  : kind === "avatars" ? <Avatars from={from} />
  : kind === "build" ? <Build from={from} />
  : <Chat from={from} />;
