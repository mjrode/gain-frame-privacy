import { Audio, Video } from "@remotion/media";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadTikTok } from "@remotion/google-fonts/TikTokSans";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AFTER, BEAT, BEFORE, Photo, clamp, outline } from "./BeforeAfter";

const { fontFamily: tiktok } = loadTikTok("normal", { weights: ["600"] });
const { fontFamily: anton } = loadAnton();
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["900"],
});

// Cut points, on the beat of the 140 bpm bed.
const CUT_1 = Math.round(6 * BEAT); // bad photo -> lean photo
const CUT_2 = Math.round(11 * BEAT); // lean photo -> app

const SOFT_SHADOW = "0 2px 6px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.6)";

const SlowPush: React.FC<{ children: React.ReactNode; to?: number }> = ({
  children,
  to = 1.06,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        scale: String(
          interpolate(frame, [0, durationInFrames], [1, to], clamp),
        ),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Slide 1: plain TikTok-style text, on screen from the first frame.
const ExcuseSlide: React.FC = () => (
  <AbsoluteFill>
    <SlowPush>
      <Photo p={BEFORE} />
    </SlowPush>
    <div
      style={{
        position: "absolute",
        top: 1080,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily: tiktok,
        fontWeight: 600,
        fontSize: 76,
        lineHeight: 1.15,
        color: "#fff",
        textShadow: SOFT_SHADOW,
      }}
    >
      I'm out of shape because
      <br />I can't stay motivated
    </div>
  </AbsoluteFill>
);

// Slide 2: the punchline slams in on the cut.
const PunchlineSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = interpolate(frame, [0, 2, 4, 6, 8], [0, -10, 8, -4, 0], clamp);
  return (
    <AbsoluteFill>
      <SlowPush to={1.08}>
        <Photo p={AFTER} />
      </SlowPush>
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: anton,
          fontSize: 150,
          lineHeight: 1,
          color: "#fff",
          letterSpacing: 1,
          textShadow: "0 6px 18px rgba(0,0,0,0.55)",
          translate: `${shake}px 0px`,
          scale: String(
            interpolate(frame, [0, 6], [1.7, 1], {
              ...clamp,
              easing: Easing.out(Easing.back(1.6)),
            }),
          ),
        }}
      >
        EXCUSE #2,423
      </div>
    </AbsoluteFill>
  );
};

// Slide 3: the real Compare screen with body fat counting down.
const ProofSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bf = Math.round(
    interpolate(frame, [BEAT, 4 * BEAT], [22, 13], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );
  const done = bf === 13;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f4f4f2" }}>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 0,
          width: 1080,
          height: 940,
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
          style={{ position: "absolute", width: 1080, top: -660 }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 30,
          right: 30,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: 56,
          lineHeight: 1.08,
          color: "#fff",
          textShadow: outline(5),
        }}
      >
        tracking my progress daily
        <br />
        kept me motivated
      </div>
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: 56,
          letterSpacing: 2,
          color: "#111",
        }}
      >
        MY BODY FAT
      </div>
      <div
        style={{
          position: "absolute",
          top: 415,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: 140,
          lineHeight: 1,
          letterSpacing: -2,
          color: "#111",
        }}
      >
        22% <span style={{ color: "#999" }}>→</span>{" "}
        <span style={{ color: done ? "#2f9e44" : "#111" }}>{bf}%</span>
      </div>
    </AbsoluteFill>
  );
};

export const Excuse: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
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
      <Sequence name="Excuse" durationInFrames={CUT_1}>
        <ExcuseSlide />
      </Sequence>
      <Sequence name="Punchline" from={CUT_1} durationInFrames={CUT_2 - CUT_1}>
        <PunchlineSlide />
      </Sequence>
      <Sequence name="Proof" from={CUT_2}>
        <ProofSlide />
      </Sequence>
    </AbsoluteFill>
  );
};
