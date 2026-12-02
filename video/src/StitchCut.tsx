import { Audio } from "@remotion/media";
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
import { AFTER, Photo, clamp, outline } from "./BeforeAfter";

const { fontFamily: tiktok } = loadTikTok("normal", { weights: ["600"] });
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["800", "900"],
});

// Stitch reply to a "cutting will kill your gains" clip.
// Dec 9 2023: 247 lb, ~22% body fat, lean mass 192.7 lb (all shown in the
// app's Deep Dive). Jun 2025: 222 lb, ~13% (Compare screen). Jun 2025 lean
// mass is derived from those two app numbers: 222 x 0.87 = 193.1 lb.

const PHOTO_1 = 75;
const PHOTO_2 = 135;
export const STITCH_DURATION = 360;

const Tiktok: React.FC<{ text: string; top: number; size?: number }> = ({
  text,
  top,
  size = 70,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 60,
      right: 60,
      textAlign: "center",
      fontFamily: tiktok,
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.15,
      color: "#fff",
      textShadow: "0 2px 8px rgba(0,0,0,0.65), 0 0 3px rgba(0,0,0,0.7)",
      whiteSpace: "pre-line",
    }}
  >
    {text}
  </div>
);

type Row = {
  label: string;
  from: number;
  to: number;
  unit: string;
  at: number;
  decimals?: number;
  highlight?: boolean;
};

const ROWS: Row[] = [
  { label: "WEIGHT", from: 247, to: 222, unit: " lb", at: 12 },
  { label: "BODY FAT", from: 22, to: 13, unit: "%", at: 52 },
  {
    label: "LEAN MASS",
    from: 192.7,
    to: 193.1,
    unit: " lb",
    at: 92,
    decimals: 1,
    highlight: true,
  },
];

const StatRow: React.FC<{ row: Row }> = ({ row }) => {
  const frame = useCurrentFrame();
  const t = frame - row.at;
  const value = interpolate(t, [6, 30], [row.from, row.to], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const shown = row.decimals ? value.toFixed(row.decimals) : Math.round(value);
  const fromShown = row.decimals ? row.from.toFixed(row.decimals) : row.from;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "30px 0",
        borderTop: "2px solid #eee",
        opacity: interpolate(t, [0, 5], [0, 1], clamp),
        translate: `0px ${interpolate(t, [0, 8], [40, 0], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })}px`,
      }}
    >
      <span
        style={{
          fontFamily: montserrat,
          fontWeight: 800,
          fontSize: 38,
          letterSpacing: 2,
          color: row.highlight ? "#2f9e44" : "#666",
        }}
      >
        {row.label}
      </span>
      <span
        style={{
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: 66,
          color: "#111",
        }}
      >
        <span style={{ color: "#aaa" }}>
          {fromShown}
          {row.unit} →{" "}
        </span>
        <span style={{ color: row.highlight ? "#2f9e44" : "#111" }}>
          {shown}
          {row.unit}
        </span>
      </span>
    </div>
  );
};

const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const stampAt = 140;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill
        style={{ filter: "brightness(0.4) blur(8px)", scale: "1.06" }}
      >
        <Photo p={AFTER} />
      </AbsoluteFill>
      <Tiktok text="what the app tracked:" top={330} size={64} />
      <div
        style={{
          position: "absolute",
          left: 50,
          right: 50,
          top: 470,
          background: "#fff",
          borderRadius: 40,
          padding: "34px 48px 20px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          translate: `0px ${interpolate(frame, [0, 10], [120, 0], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })}px`,
          opacity: interpolate(frame, [0, 6], [0, 1], clamp),
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: tiktok,
            fontWeight: 600,
            fontSize: 34,
            color: "#888",
            paddingBottom: 18,
          }}
        >
          <span>DEC 2023</span>
          <span>JUN 2025</span>
        </div>
        {ROWS.map((r) => (
          <StatRow key={r.label} row={r} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1180,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          fontSize: 96,
          lineHeight: 1.05,
          color: "#fff",
          textShadow: outline(6),
          opacity: interpolate(frame, [stampAt, stampAt + 3], [0, 1], clamp),
          scale: String(
            interpolate(frame, [stampAt, stampAt + 8], [1.6, 1], {
              ...clamp,
              easing: Easing.out(Easing.back(1.8)),
            }),
          ),
        }}
      >
        -25 lb of fat.
        <br />
        <span style={{ color: "#51cf66" }}>muscle kept.</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1440,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: tiktok,
          fontWeight: 600,
          fontSize: 32,
          color: "rgba(255,255,255,0.75)",
        }}
      >
        AI estimates from my check-in photos
      </div>
    </AbsoluteFill>
  );
};

export const StitchCut: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio
        src={staticFile("audio/chilltrap-140.m4a")}
        volume={interpolate(
          frame,
          [0, durationInFrames - 15, durationInFrames],
          [0.8, 0.8, 0],
          clamp,
        )}
      />
      <Sequence name="Before" durationInFrames={PHOTO_1}>
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
          <Img
            src={staticFile("img/dec23.png")}
            style={{
              position: "absolute",
              top: 400,
              left: 0,
              width: 1080,
              height: 1030,
            }}
          />
        </AbsoluteFill>
        <Tiktok text={"i cut 25 lbs.\nhere's what happened\nto my muscle"} top={110} />
        <Tiktok text="dec 2023 · 247 lbs" top={1480} size={54} />
      </Sequence>
      <Sequence name="After" from={PHOTO_1} durationInFrames={PHOTO_2 - PHOTO_1}>
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <AbsoluteFill style={{ scale: "1.04" }}>
            <Photo p={AFTER} />
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              background: "#fff",
              opacity: interpolate(frame - PHOTO_1, [0, 1, 6], [0.5, 0.5, 0], clamp),
            }}
          />
        </AbsoluteFill>
        <Tiktok text="jun 2025 · 222 lbs" top={1480} size={54} />
      </Sequence>
      <Sequence name="Stats" from={PHOTO_2}>
        <StatsScene />
      </Sequence>
    </AbsoluteFill>
  );
};
