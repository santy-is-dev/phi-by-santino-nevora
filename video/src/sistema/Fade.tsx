import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Fundido suave de entrada/salida para cualquier escena dentro de un <Sequence>.
// `drift`: px de desplazamiento vertical (entra desde abajo, sale hacia arriba).
export const Fade: React.FC<{
  children: React.ReactNode;
  fadeIn?: number;
  fadeOut?: number;
  drift?: number;
}> = ({ children, fadeIn = 12, fadeOut = 12, drift = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const a =
    fadeIn > 0 ? interpolate(frame, [0, fadeIn], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const b =
    fadeOut > 0
      ? interpolate(frame, [durationInFrames - fadeOut, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
        })
      : 1;
  const y = drift * ((1 - a) - (1 - b));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(a, b), transform: `translateY(${y}px)` }}>
      {children}
    </div>
  );
};
