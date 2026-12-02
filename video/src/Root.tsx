import { Composition } from "remotion";
import { FPS, H, W } from "./sistema/theme";
import { Reel } from "./sistema/Reel";
import { REELS } from "./reels";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Reels del sistema: se arman desde un guion (src/reels) */}
      {REELS.map((spec) => (
        <Composition
          key={spec.id}
          id={spec.id}
          component={Reel}
          durationInFrames={Math.ceil(spec.durationSec * FPS)}
          fps={FPS}
          width={W}
          height={H}
          defaultProps={{ spec }}
        />
      ))}
    </>
  );
};
