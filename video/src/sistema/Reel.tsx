import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Background, FloatingShapes, Grain, MaskText } from "./fx";
import { Fade } from "./Fade";
import { BRANDS, DEFAULT_BRAND } from "../marcas";
import { BrandProvider, rgba, useBrand, withGlyphs } from "./brand";
import { FPS } from "./theme";
import type { ReelSpec, Scene } from "./types";
import { buildSfx } from "./sfx";
import { Art } from "./Art";

const sec = (s: number) => Math.round(s * FPS);
const O = 15; // solape de fundidos entre escenas (0,5 s)

// Empuje de cámara lento dentro de cada escena (nada queda quieto)
const Push: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, 1.06], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>;
};

// ── Escena: titular palabra por palabra + subrayado que se dibuja ──
const HeadlineScene: React.FC<{ scene: Extract<Scene, { type: "headline" }> }> = ({ scene }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = useBrand();
  const at = (s: number) => sec(s - scene.from);
  const line = spring({ frame: f - 14, fps, config: { damping: 20, stiffness: 70 } });
  const hl = Object.fromEntries(Object.entries(scene.highlights ?? {}).map(([i, s]) => [i, at(s)]));
  return (
    <>
      {scene.art ? (
        <>
          <MaskText text={scene.text} size={scene.size ?? 78} top={270} height={470} startFrame={3} stagger={scene.stagger ?? 7} highlights={hl} />
          <Art kind={scene.art} from={scene.from} />
        </>
      ) : (
        <>
          <MaskText text={scene.text} size={scene.size ?? 84} top={560} height={700} startFrame={3} stagger={scene.stagger ?? 7} highlights={hl} />
          <div
            style={{
              position: "absolute", left: 540 - 130, top: 1290, width: 260 * line, height: 10, borderRadius: 5, background: b.accent,
              boxShadow: `0 6px 18px ${rgba(b.accent, 0.5)}`,
            }}
          />
        </>
      )}
    </>
  );
};

// ── Escena: paneles que salen del centro con rotación 3D suave ──
const CardsScene: React.FC<{ scene: Extract<Scene, { type: "cards" }> }> = ({ scene }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = useBrand();
  const at = (s: number) => sec(s - scene.from);
  const n = scene.items.length;
  const rows = Math.ceil(n / 2);
  const cw = n === 1 ? 640 : 440;
  const ch = n === 1 ? 480 : n === 2 ? 380 : 300;
  const gapY = 70;
  const top = n === 1 ? 640 : n === 2 ? 700 : 640;
  const hl = Object.fromEntries(Object.entries(scene.highlights ?? {}).map(([i, s]) => [i, at(s)]));
  const badge = scene.badge ? spring({ frame: f - at(scene.badge.at), fps, config: { damping: 10, stiffness: 130, mass: 0.7 } }) : 0;
  return (
    <>
      <MaskText text={scene.text} startFrame={3} stagger={7} highlights={hl} />
      {scene.items.map((it, i) => {
        const row = Math.floor(i / 2);
        const inRow = row === rows - 1 && n % 2 === 1 ? 1 : 2;
        const col = i % 2;
        const cx = inRow === 1 ? 540 : col === 0 ? 300 : 780;
        const cy = top + row * (ch + gapY) + ch / 2;
        const s = spring({ frame: f - at(it.at), fps, config: { damping: 13, stiffness: 90, mass: 0.9 } });
        const bob = Math.sin(f / 34 + i * 1.7) * 9;
        const rotY = (col === 0 ? -80 : 80) * (1 - s) + (col === 0 ? -9 : 9) + Math.sin(f / 52 + i) * 3;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: cx - cw / 2, top: cy - ch / 2, width: cw, height: ch, perspective: 1100,
              opacity: Math.min(1, s * 1.6), pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute", inset: 0, borderRadius: 28, background: b.neutral, overflow: "hidden", transformStyle: "preserve-3d",
                transform: `translate(${(540 - cx) * (1 - s)}px, ${(1010 - cy) * (1 - s) + bob}px) rotateY(${rotY}deg) rotateX(${(1 - s) * 16}deg) scale(${0.35 + 0.65 * s})`,
                boxShadow: "0 30px 50px rgba(0,0,0,0.38), 0 8px 14px rgba(0,0,0,0.25)",
              }}
            >
              <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 16, background: b.accent }} />
              <div style={{ position: "absolute", left: 34, top: 50, fontFamily: b.display, fontWeight: b.displayWeight, fontSize: 84, color: b.primary, lineHeight: 1, fontVariantNumeric: b.numberVariant }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              {it.logo ? (
                <Img
                  src={staticFile(it.logo.file)}
                  style={{ position: "absolute", right: 28, top: 40, width: n === 1 ? 190 : 130, height: (n === 1 ? 190 : 130) / it.logo.ratio }}
                />
              ) : null}
              <div style={{ position: "absolute", left: 34, right: 30, bottom: it.sub ? 84 : 44, fontFamily: b.display, fontWeight: b.displayWeight, fontSize: n === 1 ? (it.label.length > 12 ? 62 : 76) : it.label.length > 12 ? 46 : 54, color: b.primary, lineHeight: 1.1 }}>
                {withGlyphs(b, it.label)}
              </div>
              {it.sub ? (
                <div style={{ position: "absolute", left: 34, right: 30, bottom: 36, fontFamily: b.body, fontWeight: 500, fontSize: n === 1 ? 34 : 28, color: "#5B6679" }}>
                  {withGlyphs(b, it.sub)}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
      {scene.art ? <Art kind={scene.art} from={scene.from} /> : null}
      {scene.badge ? (
        <div
          style={{
            position: "absolute", left: 0, right: 0, top: top + rows * (ch + gapY) + 10, textAlign: "center",
            opacity: Math.min(1, badge), transform: `translateY(${(1 - badge) * 30}px) scale(${0.8 + 0.2 * badge})`,
          }}
        >
          <span
            style={{
              fontFamily: b.body, fontWeight: 700, fontSize: 44, color: b.primary, background: b.accent, padding: "12px 38px",
              borderRadius: 999, boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
            }}
          >
            {withGlyphs(b, scene.badge.text)}
          </span>
        </div>
      ) : null}
    </>
  );
};

// ── Escena: cierre con título grande, llamada a la acción, usuario y crédito ──
const ClosingScene: React.FC<{ scene: Extract<Scene, { type: "closing" }> }> = ({ scene }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = useBrand();
  const at = (s: number) => sec(s - scene.from);
  const sp = (t: number, d = 14, k = 120) => spring({ frame: f - at(t), fps, config: { damping: d, stiffness: k, mass: 0.8 } });
  const rise = (s: number): React.CSSProperties => ({ opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 40}px)` });
  const ring = interpolate(f - at(scene.titleAt), [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      {/* anillo que se expande al aparecer el título */}
      <div
        style={{
          position: "absolute", left: 540 - 260 * (0.6 + ring), top: 560 - 260 * (0.6 + ring), width: 520 * (0.6 + ring), height: 520 * (0.6 + ring),
          borderRadius: "50%", border: `${6 - 4 * ring}px solid ${b.accent}`, opacity: (1 - ring) * 0.8,
        }}
      />
      <MaskText text={scene.title} size={scene.titleSize ?? 170} top={430} height={260} startFrame={at(scene.titleAt) + 0} stagger={5} color={b.white} />
      {scene.subtitle ? (
        <div
          style={{
            position: "absolute", top: 760, left: 80, right: 80, textAlign: "center", fontFamily: b.display, fontWeight: 500, fontSize: 42,
            lineHeight: 1.2, color: b.white, ...rise(sp(scene.titleAt + 0.3, 16)),
          }}
        >
          {withGlyphs(b, scene.subtitle)}
        </div>
      ) : null}
      {scene.cta ? (
        <div style={{ position: "absolute", top: 940, left: 0, right: 0, textAlign: "center", ...rise(sp(scene.cta.at, 11, 140)) }}>
          <span
            style={{
              fontFamily: b.body, fontWeight: 700, fontSize: 48, color: b.primary, background: b.white, padding: "16px 44px",
              borderRadius: 999, boxShadow: "0 12px 26px rgba(0,0,0,0.3)",
            }}
          >
            {withGlyphs(b, scene.cta.text)}
          </span>
        </div>
      ) : null}
      {scene.handle ? (
        <div
          style={{
            position: "absolute", top: 1080, left: 0, right: 0, textAlign: "center", fontFamily: b.body, fontWeight: 700, fontSize: 64,
            color: b.accent, ...rise(sp(scene.handle.at, 12)),
          }}
        >
          {scene.handle.text}
        </div>
      ) : null}
      {scene.hero ? (() => {
        const hs = sp(scene.hero.at, 10, 90);
        return (
          <>
            <div
              style={{
                position: "absolute", left: 540 - 270, top: 1420 - 270, width: 540, height: 540, borderRadius: "50%", opacity: Math.min(1, hs),
                background: "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 45%, rgba(255,255,255,0) 70%)",
                transform: `scale(${0.5 + 0.5 * hs})`,
              }}
            />
            <Img
              src={staticFile(scene.hero.file)}
              style={{
                position: "absolute", left: 540 - scene.hero.w / 2, top: 1420 - scene.hero.h / 2 + Math.sin(f / 40) * 8, width: scene.hero.w, height: scene.hero.h,
                opacity: Math.min(1, hs), transform: `scale(${0.5 + 0.5 * hs}) rotate(${(1 - hs) * -8}deg)`,
              }}
            />
          </>
        );
      })() : null}
      {scene.credit ? (
        <div
          style={{
            position: "absolute", top: 1200, left: 0, right: 0, textAlign: "center", fontFamily: b.body, fontWeight: 500, fontSize: 30,
            color: b.creditColor ?? b.white, opacity: 0.85 * interpolate(f - at(scene.credit.at), [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {withGlyphs(b, scene.credit.text)}
        </div>
      ) : null}
    </>
  );
};

const renderScene = (s: Scene) =>
  s.type === "headline" ? <HeadlineScene scene={s} /> : s.type === "cards" ? <CardsScene scene={s} /> : <ClosingScene scene={s} />;

// ── Isotipo de la marca: abajo a la derecha (dentro del margen seguro), fijo y sin sombra ──
const Isotipo: React.FC<{ hideFrom?: number }> = ({ hideFrom }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = useBrand();
  const iso = b.isotipo;
  if (!iso) return null;
  const s = spring({ frame: f - 12, fps, config: { damping: 12, stiffness: 110 } });
  const pad = iso.chip ? 26 : iso.halo ? 46 : 0;
  const hide = hideFrom === undefined ? 0 : interpolate(f - sec(hideFrom), [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bw = iso.w + pad * 2;
  const bh = iso.h + pad * 2;
  return (
    <div
      style={{
        position: "absolute", left: 1080 - 80 - bw, top: 1920 - 250 - 24 - bh + Math.sin(f / 45) * 4, width: bw, height: bh,
        borderRadius: iso.chip ? 36 : "50%",
        background: iso.chip ? b.neutral : iso.halo ? "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.6) 48%, rgba(255,255,255,0) 72%)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: iso.chip ? "0 14px 30px rgba(0,0,0,0.25)" : undefined, opacity: Math.min(1, s) * (1 - hide), transform: `scale(${0.6 + 0.4 * s})`,
      }}
    >
      <Img src={staticFile(iso.file)} style={{ width: iso.w, height: iso.h }} />
    </div>
  );
};

// ── Sonido: efectos automáticos a partir del guion + música con la voz "por debajo" ──
const Sound: React.FC<{ spec: ReelSpec }> = ({ spec }) => {
  const fx = buildSfx(spec);
  const v = spec.voice;
  const vs = v ? sec(v.startAt) : 0;
  const ve = v ? sec(v.startAt + v.durationSec) : 0;
  return (
    <>
      {fx.map(([name, at, vol, dur], i) => (
        <Sequence key={i} from={sec(at)} durationInFrames={sec(dur) + 2} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      {spec.music !== false ? (
        <Audio
          src={staticFile("sfx/music.wav")}
          volume={(f) =>
            v
              ? interpolate(f, [0, vs - 5, vs + 10, ve - 10, ve + 30], [0.16, 0.16, 0.075, 0.075, 0.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.14
          }
        />
      ) : null}
    </>
  );
};

// ── Composición genérica: todo reel del sistema se arma desde un ReelSpec ──
export const Reel: React.FC<{ spec: ReelSpec }> = ({ spec }) => {
  const brand = BRANDS[spec.brand ?? DEFAULT_BRAND];
  if (!brand) throw new Error(`Marca "${spec.brand}" sin configurar en src/marcas/index.ts (revisar CLAUDE.md).`);
  return (
    <BrandProvider brand={brand}>
      <AbsoluteFill style={{ background: brand.primary }}>
        {spec.voice ? (
          <Sequence from={sec(spec.voice.startAt)} layout="none">
            <Audio src={staticFile(spec.voice.file)} />
          </Sequence>
        ) : null}
        <Background />
        <FloatingShapes />
        {spec.scenes.map((s, i) => {
          const last = i === spec.scenes.length - 1;
          return (
            <Sequence key={i} from={sec(s.from)} durationInFrames={sec(s.to - s.from) + (last ? 0 : O)} layout="none">
              <Fade fadeIn={i === 0 ? 0 : O} fadeOut={last ? 0 : O} drift={i === 0 ? 0 : 30}>
                <Push>{renderScene(s)}</Push>
              </Fade>
            </Sequence>
          );
        })}
        <Isotipo hideFrom={spec.scenes.find((s) => s.type === "closing" && s.hero)?.from} />
        <Grain />
        <Sound spec={spec} />
      </AbsoluteFill>
    </BrandProvider>
  );
};
