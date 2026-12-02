import { Audio, Video } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", { weights: ["800", "900"] });

// 140 bpm music bed: one beat = 60/140 s.
export const BEAT = (60 / 140) * 30; // frames at 30fps

// Body-aligned placement on a 1080x1920 canvas (shoulders line up).
export const BEFORE = { src: "img/day1.jpg", s: 1.462, left: -197, top: -394 };
export const AFTER = { src: "img/day566.jpg", s: 1.49, left: -196, top: -295 };

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const Photo: React.FC<{ p: typeof BEFORE }> = ({ p }) => (
  <Img
    src={staticFile(p.src)}
    style={{
      position: "absolute",
      width: 1200 * p.s,
      height: 1600 * p.s,
      left: p.left,
      top: p.top,
    }}
  />
);

// Solid outline built from text-shadows, so the stroke sits outside the letters.
export const outline = (r: number) => {
  const parts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    parts.push(
      `${(Math.cos(a) * r).toFixed(1)}px ${(Math.sin(a) * r).toFixed(1)}px 0 #000`,
    );
  }
  parts.push("0 10px 28px rgba(0,0,0,0.4)");
  return parts.join(", ");
};

// TikTok-native caption: heavy white type with a thick black outline.
const Caption: React.FC<{
  lines: string[];
  size: number;
  top: number;
  enterAt?: number;
  color?: string;
}> = ({ lines, size, top, enterAt = 0, color = "#fff" }) => {
  const frame = useCurrentFrame();
  const t = frame - enterAt;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.08,
        color,
        textShadow: outline(Math.max(4, Math.round(size * 0.07))),
        opacity: enterAt === 0 ? 1 : interpolate(t, [0, 3], [0, 1], clamp),
        scale:
          enterAt === 0
            ? 1
            : interpolate(t, [0, 7], [1.25, 1], {
                ...clamp,
                easing: Easing.spring({ damping: 11 }),
                output: "perceptual-scale",
              }),
      }}
    >
      {lines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
};

// Full-bleed before/after with an eased wipe that follows the beat.
const WipeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const ease = Easing.bezier(0.65, 0, 0.35, 1);
  const w1 = 6 * BEAT; // first reveal starts
  const w2 = w1 + 2 * BEAT; // fully revealed
  const b1 = w2 + 3 * BEAT; // peek back
  const b2 = b1 + BEAT;
  const b3 = b2 + BEAT;

  // Percentage of the frame (from the left) that shows the AFTER photo.
  const reveal = interpolate(
    frame,
    [w1, w2, b1, b2, b3],
    [0, 100, 100, 35, 100],
    { ...clamp, easing: ease },
  );
  const flash = interpolate(frame, [w2, w2 + 1, w2 + 4], [0, 0.3, 0], clamp);
  const push = interpolate(frame, [0, durationInFrames], [1, 1.07], clamp);
  const bump = interpolate(frame, [w2, w2 + 4, w2 + 12], [1, 1.035, 1], clamp);
  const lineX = (reveal / 100) * 1080;
  const showLine = reveal > 0.5 && reveal < 99.5;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill style={{ scale: String(push * bump) }}>
        <Photo p={BEFORE} />
        <AbsoluteFill style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}>
          <Photo p={AFTER} />
        </AbsoluteFill>
      </AbsoluteFill>
      {showLine ? (
        <>
          <div
            style={{
              position: "absolute",
              left: lineX - 3,
              top: 0,
              width: 6,
              height: 1920,
              background: "#fff",
              boxShadow: "0 0 30px rgba(255,255,255,0.9)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: lineX - 44,
              top: 960 - 44,
              width: 88,
              height: 88,
              borderRadius: 44,
              background: "#fff",
              boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily,
              fontWeight: 900,
              fontSize: 38,
              color: "#111",
            }}
          >
            ⇆
          </div>
        </>
      ) : null}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// The real Compare screen, cropped to the photo pair and toolbar.
const ProofScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const score = Math.round(
    interpolate(frame, [BEAT, 4 * BEAT], [46, 78], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );
  const CROP_TOP = 660;
  const CROP_H = 940;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f4f4f2" }}>
      <div
        style={{
          position: "absolute",
          top: 610,
          left: 0,
          width: 1080,
          height: CROP_H,
          overflow: "hidden",
          scale: String(
            interpolate(frame, [0, 10], [1.12, 1], {
              ...clamp,
              easing: Easing.spring({ damping: 14 }),
            }),
          ),
        }}
      >
        <Video
          src={staticFile("rec/compare.mp4")}
          trimBefore={1 * fps}
          muted
          style={{ position: "absolute", width: 1080, top: -CROP_TOP }}
        />
      </div>
      <Caption
        lines={["this app showed me", "i was making progress", "when i couldn't see it"]}
        size={62}
        top={170}
      />
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontWeight: 900,
          fontSize: 150,
          lineHeight: 1,
          color: "#111",
          letterSpacing: -2,
        }}
      >
        46 <span style={{ color: "#999" }}>→</span>{" "}
        <span style={{ color: score === 78 ? "#2f9e44" : "#111" }}>
          {score}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const BeforeAfter: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const proofAt = Math.round(14 * BEAT);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio
        src={staticFile("audio/chilltrap-140.m4a")}
        volume={interpolate(
          frame,
          [0, durationInFrames - 15, durationInFrames],
          [0.9, 0.9, 0],
          clamp,
        )}
      />
      <Sequence name="Wipe" durationInFrames={proofAt}>
        <WipeScene />
        <Caption
          lines={["before and after", "18 months of", "being locked in"]}
          size={84}
          top={230}
        />
      </Sequence>
      <Sequence name="Proof" from={proofAt}>
        <ProofScene />
      </Sequence>
    </AbsoluteFill>
  );
};
