import { Audio, Video } from "@remotion/media";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadTikTok } from "@remotion/google-fonts/TikTokSans";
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
import { BEAT, clamp, outline } from "./BeforeAfter";

const { fontFamily: tiktok } = loadTikTok("normal", { weights: ["600"] });
const { fontFamily: anton } = loadAnton();
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["900"],
});

const CUT_1 = Math.round(6 * BEAT);
const CUT_2 = Math.round(11 * BEAT);
export const EXCUSE_SERIES_DURATION = 290;

type Pic = { src: string; w: number; h: number };
type Proof =
  | { kind: "slider"; label: string; value: string }
  | { kind: "timeline"; label: string }
  | { kind: "card"; src: string; w: number; h: number };

export type Episode = {
  excuse: string; // second half of "I'm out of shape because ..."
  number: string;
  before: Pic;
  after: Pic;
  closing: [string, string];
  proof: Proof;
};

// Every photo is a real check-in; every number is shown on a real app screen.
export const EPISODES: Record<string, Episode> = {
  DeskJob: {
    excuse: "I work a desk job",
    number: "#2,431",
    before: { src: "img/ex/nov23.png", w: 1080, h: 1420 }, // Nov 17 2023
    after: { src: "img/carousel/mar25.png", w: 1080, h: 1420 }, // Mar 21 2025
    closing: ["the photos kept", "me honest"],
    proof: { kind: "slider", label: "MY BODY FAT", value: "22% → 13%" },
  },
  NoTime: {
    excuse: "I don't have time",
    number: "#2,467",
    before: { src: "img/dec23.png", w: 1290, h: 1230 }, // Dec 9 2023
    after: { src: "img/ex/mar26a.jpg", w: 1200, h: 1600 }, // Mar 2026
    closing: ["one mirror photo", "at a time"],
    proof: { kind: "timeline", label: "50 CHECK-INS" },
  },
};

// Fit the photo to the frame width, centred, with a slow push.
const FitPhoto: React.FC<{ pic: Pic; to?: number }> = ({ pic, to = 1.05 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const h = (1080 / pic.w) * pic.h;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <Img
        src={staticFile(pic.src)}
        style={{
          position: "absolute",
          width: 1080,
          height: h,
          left: 0,
          top: Math.max(0, (1920 - h) / 2),
          scale: String(
            interpolate(frame, [0, durationInFrames], [1, to], clamp),
          ),
        }}
      />
    </AbsoluteFill>
  );
};

const ExcuseText: React.FC<{ excuse: string }> = ({ excuse }) => (
  <div
    style={{
      position: "absolute",
      top: 1100,
      left: 60,
      right: 60,
      textAlign: "center",
      fontFamily: tiktok,
      fontWeight: 600,
      fontSize: 74,
      lineHeight: 1.15,
      color: "#fff",
      textShadow: "0 2px 8px rgba(0,0,0,0.65), 0 0 3px rgba(0,0,0,0.7)",
    }}
  >
    I'm out of shape because
    <br />
    {excuse}
  </div>
);

const Punchline: React.FC<{ number: string }> = ({ number }) => {
  const frame = useCurrentFrame();
  const shake = interpolate(frame, [0, 2, 4, 6, 8], [0, -10, 8, -4, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 1080,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: anton,
        fontSize: 150,
        lineHeight: 1,
        color: "#fff",
        letterSpacing: 1,
        textShadow: "0 6px 18px rgba(0,0,0,0.6)",
        translate: `${shake}px 0px`,
        scale: String(
          interpolate(frame, [0, 6], [1.7, 1], {
            ...clamp,
            easing: Easing.out(Easing.back(1.6)),
          }),
        ),
      }}
    >
      EXCUSE {number}
    </div>
  );
};

const BigLabel: React.FC<{ label: string; value?: string; top: number }> = ({
  label,
  value,
  top,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: montserrat,
      fontWeight: 900,
      color: "#fff",
      textShadow: outline(6),
    }}
  >
    <div style={{ fontSize: 54, letterSpacing: 2 }}>{label}</div>
    {value ? (
      <div style={{ fontSize: 140, lineHeight: 1.05, color: "#51cf66" }}>
        {value}
      </div>
    ) : null}
  </div>
);

const ProofScene: React.FC<{ ep: Episode }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = interpolate(frame, [0, 10], [1.1, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 14 }),
  });
  const { proof } = ep;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b", overflow: "hidden" }}>
      {proof.kind === "slider" ? (
        <>
          {/* Compare slider: photo area x 100-950, y 700-1790 */}
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 560,
              width: 900,
              height: 1154,
              overflow: "hidden",
              borderRadius: 32,
              scale: String(pop),
            }}
          >
            <Video
              src={staticFile("rec/compare.mp4")}
              trimBefore={7.8 * fps}
              muted
              style={{
                position: "absolute",
                width: 1080 * (900 / 850),
                left: -100 * (900 / 850),
                top: -700 * (900 / 850),
              }}
            />
          </div>
          <BigLabel label={proof.label} value={proof.value} top={340} />
        </>
      ) : null}
      {proof.kind === "timeline" ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 420,
              width: 1080,
              height: 1420,
              overflow: "hidden",
              scale: String(pop),
            }}
          >
            <Video
              src={staticFile("rec/timeline.mp4")}
              trimBefore={1 * fps}
              playbackRate={2.5}
              muted
              style={{ position: "absolute", width: 1080, top: -540 }}
            />
          </div>
          <BigLabel label={proof.label} top={330} />
        </>
      ) : null}
      {proof.kind === "card" ? (
        <Img
          src={staticFile(proof.src)}
          style={{
            position: "absolute",
            left: (1080 - 1000) / 2,
            top: 520,
            width: 1000,
            height: (1000 / proof.w) * proof.h,
            borderRadius: 36,
            scale: String(pop),
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: proof.kind === "card" ? 230 : 150,
          left: 40,
          right: 40,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: proof.kind === "card" ? 76 : 60,
          lineHeight: 1.08,
          color: "#fff",
          textShadow: outline(5),
        }}
      >
        {ep.closing[0]}
        <br />
        {ep.closing[1]}
      </div>
    </AbsoluteFill>
  );
};

export const ExcuseEpisode: React.FC<{ id: string }> = ({ id }) => {
  const ep = EPISODES[id];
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
        <FitPhoto pic={ep.before} />
        <ExcuseText excuse={ep.excuse} />
      </Sequence>
      <Sequence name="Punchline" from={CUT_1} durationInFrames={CUT_2 - CUT_1}>
        <FitPhoto pic={ep.after} to={1.08} />
        <Punchline number={ep.number} />
      </Sequence>
      <Sequence name="Proof" from={CUT_2}>
        <ProofScene ep={ep} />
      </Sequence>
    </AbsoluteFill>
  );
};
