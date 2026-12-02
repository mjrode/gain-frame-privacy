import { Audio } from "@remotion/media";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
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
import { clamp, outline } from "./BeforeAfter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "600", "700"],
});
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["900"],
});

// Every verdict below is quoted word for word from the app's Deep Dive
// Compare for the Aug 26 2025 -> Feb 23 2026 check-ins
// (docs/assets/deep-dive-compare/*.webp).

const HOOK_END = 75;
const A_END = 195;
const B_END = 300;
const C_END = 420;
export const COACH_DURATION = 510;

export const Caption: React.FC<{ lines: string[]; size: number; top: number }> = ({
  lines,
  size,
  top,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 40,
      right: 40,
      textAlign: "center",
      fontFamily: montserrat,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.08,
      color: "#fff",
      textShadow: outline(Math.round(size * 0.07)),
    }}
  >
    {lines.map((l) => (
      <div key={l}>{l}</div>
    ))}
  </div>
);

// The analysed photo stays on screen the whole time and dims once the
// verdict cards arrive.
const PhotoBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <Img
        src={staticFile("img/coach/feb26.png")}
        style={{
          position: "absolute",
          width: 1080,
          height: 1449,
          top: 330,
          left: 0,
          scale: String(interpolate(frame, [0, C_END], [1, 1.08], clamp)),
          filter: `brightness(${interpolate(frame, [HOOK_END - 6, HOOK_END + 6], [1, 0.45], clamp)}) blur(${interpolate(frame, [HOOK_END - 6, HOOK_END + 6], [0, 6], clamp)}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

type Pill = { label: string; tone: "bad" | "mid" | "good" };

const PILL_STYLE: Record<Pill["tone"], React.CSSProperties> = {
  bad: { background: "#fde4e4", color: "#d6336c" },
  mid: { background: "#fff1d6", color: "#d08c00" },
  good: { background: "#2f9e44", color: "#fff" },
};

const PillTag: React.FC<{ pill: Pill; appearAt: number }> = ({
  pill,
  appearAt,
}) => {
  const frame = useCurrentFrame();
  return (
    <span
      style={{
        ...PILL_STYLE[pill.tone],
        display: "inline-block",
        padding: "10px 26px",
        borderRadius: 999,
        fontFamily: inter,
        fontWeight: 700,
        fontSize: 36,
        opacity: interpolate(frame, [appearAt, appearAt + 3], [0, 1], clamp),
        scale: String(
          interpolate(frame, [appearAt, appearAt + 8], [1.6, 1], {
            ...clamp,
            easing: Easing.out(Easing.back(2)),
          }),
        ),
      }}
    >
      {pill.label}
    </span>
  );
};

// An app-style card that slides up, then types its body text.
export const VerdictCard: React.FC<{
  icon: string;
  iconColor: string;
  header: string;
  title?: string;
  body: string;
  from?: Pill;
  to?: Pill;
}> = ({ icon, iconColor, header, title, body, from, to }) => {
  const frame = useCurrentFrame();
  const typeStart = 10;
  const charsPerFrame = body.length > 120 ? 3.2 : 1.6;
  const shown = Math.max(0, Math.floor((frame - typeStart) * charsPerFrame));
  const typed = body.slice(0, shown);
  const typingDone = shown >= body.length;
  const doneAt = typeStart + Math.ceil(body.length / charsPerFrame);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 620,
        background: "#fff",
        borderRadius: 44,
        padding: "48px 52px 56px",
        boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
        fontFamily: inter,
        color: "#111",
        translate: `0px ${interpolate(frame, [0, 9], [160, 0], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })}px`,
        opacity: interpolate(frame, [0, 5], [0, 1], clamp),
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontWeight: 700,
          fontSize: 44,
        }}
      >
        <span style={{ color: iconColor, fontSize: 46 }}>{icon}</span>
        {header}
      </div>
      {title ? (
        <div style={{ marginTop: 34, fontWeight: 700, fontSize: 46 }}>
          {title}
        </div>
      ) : null}
      {from && to ? (
        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <PillTag pill={from} appearAt={4} />
          <span style={{ fontSize: 40, color: "#2f9e44", fontWeight: 700 }}>
            →
          </span>
          <PillTag pill={to} appearAt={doneAt + 4} />
        </div>
      ) : null}
      <div
        style={{
          marginTop: 30,
          fontSize: 44,
          lineHeight: 1.35,
          color: "#333",
          minHeight: 120,
        }}
      >
        {typed}
        <span
          style={{
            opacity: typingDone ? 0 : 1,
            color: "#999",
            fontWeight: 400,
          }}
        >
          |
        </span>
      </div>
    </div>
  );
};

// Closing beat: the real Deep Dive screen scrolls by as proof.
const ProofScroll: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = 1080 / 1290;
  return (
    <AbsoluteFill style={{ backgroundColor: "#f2f2f2", overflow: "hidden" }}>
      <Img
        src={staticFile("img/coach/improvements.png")}
        style={{
          position: "absolute",
          width: 1080,
          left: 0,
          top: interpolate(
            frame,
            [0, durationInFrames],
            [-240 * scale, -900 * scale],
            { ...clamp, easing: Easing.inOut(Easing.cubic) },
          ),
          opacity: interpolate(frame, [0, 6], [0, 1], clamp),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%)",
        }}
      />
      <Caption lines={["now i know exactly", "what to fix"]} size={76} top={210} />
    </AbsoluteFill>
  );
};

export const CoachVerdict: React.FC = () => {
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
      <Sequence name="Photo" durationInFrames={C_END}>
        <PhotoBackdrop />
      </Sequence>
      <Sequence name="Hook" durationInFrames={HOOK_END}>
        <Caption
          lines={["i asked AI what's", "holding my physique back"]}
          size={66}
          top={150}
        />
      </Sequence>
      <Sequence name="Reaction 1" from={HOOK_END} durationInFrames={A_END - HOOK_END}>
        <Caption lines={["it didn't hold back"]} size={72} top={330} />
      </Sequence>
      <Sequence name="Reaction 2" from={A_END} durationInFrames={B_END - A_END}>
        <Caption lines={["it also caught this"]} size={72} top={330} />
      </Sequence>
      <Sequence name="Reaction 3" from={B_END} durationInFrames={C_END - B_END}>
        <Caption lines={["then gave me a plan"]} size={72} top={330} />
      </Sequence>
      <Sequence name="Watch area" from={HOOK_END} durationInFrames={A_END - HOOK_END}>
        <VerdictCard
          icon="↘"
          iconColor="#e8590c"
          header="Watch Areas"
          body="Lower midsection still holds enough fat to obscure deep ab definition"
        />
      </Sequence>
      <Sequence name="Improvement" from={A_END} durationInFrames={B_END - A_END}>
        <VerdictCard
          icon="↗"
          iconColor="#2f9e44"
          header="Improvements"
          title="Front Delts"
          from={{ label: "Developing", tone: "mid" }}
          to={{ label: "Strong", tone: "good" }}
          body="Significant increase in roundness and thickness at the front of the shoulder."
        />
      </Sequence>
      <Sequence name="Recommendation" from={B_END} durationInFrames={C_END - B_END}>
        <VerdictCard
          icon="●"
          iconColor="#f2c94c"
          header="Recommendations"
          title="Aggressive Caloric Deficit"
          body="To hit your weight loss goal, transition to a 500-750 calorie deficit. Aim for 240g of protein daily to protect this new muscle mass while the fat comes off."
        />
      </Sequence>
      <Sequence name="Proof" from={C_END}>
        <ProofScroll />
      </Sequence>
    </AbsoluteFill>
  );
};
