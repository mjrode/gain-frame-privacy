import { Audio, Video } from "@remotion/media";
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
import { Caption, VerdictCard } from "./CoachVerdict";

const { fontFamily: tiktok } = loadTikTok("normal", { weights: ["600"] });
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["900"],
});

// The coach lines are quoted word for word from the current app's Deep Dive
// and Coach chat on the Dec 9 2023 check-in (tiktok-media/ScreenRecording_
// 12-02-2026 15-23-27_1.mov). The payoff numbers come from the Jun 2025
// check-in: score 78, body fat ~13%.

const S1 = 84; // heaviest photo
const S2 = 174; // real Deep Dive screen
const S3 = 294; // honest verdict
const S4 = 414; // the plan
const S5 = 474; // 18 months of check-ins
export const STORY_DURATION = 600;

// Dec 9 2023 photo, cropped from the app (1290x1290), filling the frame.
const Dec23: React.FC<{ dim?: boolean }> = ({ dim = false }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <Img
        src={staticFile("img/dec23.png")}
        style={{
          position: "absolute",
          width: 1080,
          height: 1030,
          left: 0,
          top: 400,
          scale: String(interpolate(frame, [0, 300], [1, 1.04], clamp)),
          filter: dim ? "brightness(0.42) blur(6px)" : "none",
        }}
      />
    </AbsoluteFill>
  );
};

const Tag: React.FC<{ text: string; top: number }> = ({ text, top }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: tiktok,
      fontWeight: 600,
      fontSize: 54,
      color: "#fff",
      textShadow: "0 2px 6px rgba(0,0,0,0.6), 0 0 2px rgba(0,0,0,0.7)",
    }}
  >
    {text}
  </div>
);

// The real Deep Dive opening on the Dec 2023 photo.
const DeepDiveClip: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 0,
          width: 1080,
          height: 1560,
          overflow: "hidden",
        }}
      >
        <Video
          src={staticFile("rec/coach.mp4")}
          trimBefore={2.6 * fps}
          muted
          style={{ position: "absolute", width: 1080, top: -170 }}
        />
      </div>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 22%)",
        }}
      />
      <Caption lines={["it started with", "the good news"]} size={68} top={150} />
    </AbsoluteFill>
  );
};

// A fast run through 18 months of check-ins from the Photos timeline.
const TimelineRun: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <Video
        src={staticFile("rec/timeline.mp4")}
        trimBefore={1 * fps}
        playbackRate={4}
        muted
        style={{
          position: "absolute",
          width: 1080,
          left: 0,
          top: 360 - 545,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 360,
          background: "#000",
        }}
      />
      <Caption lines={["18 months later"]} size={84} top={230} />
    </AbsoluteFill>
  );
};

const Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const bf = Math.round(
    interpolate(frame, [12, 50], [22, 13], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: String(
            interpolate(frame, [0, durationInFrames], [1.04, 1.1], clamp),
          ),
        }}
      >
        <Photo p={AFTER} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "#fff",
          opacity: interpolate(frame, [0, 1, 6], [0.5, 0.5, 0], clamp),
        }}
      />
      <Caption lines={["same guy.", "jun 2025."]} size={84} top={220} />
      <div
        style={{
          position: "absolute",
          top: 1170,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: montserrat,
          fontWeight: 900,
          color: "#fff",
          textShadow: outline(6),
        }}
      >
        <div style={{ fontSize: 52, letterSpacing: 2 }}>MY BODY FAT</div>
        <div style={{ fontSize: 150, lineHeight: 1.05 }}>
          22% → <span style={{ color: bf === 13 ? "#51cf66" : "#fff" }}>{bf}%</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StoryCoach: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio
        src={staticFile("audio/chilltrap-140.m4a")}
        volume={interpolate(
          frame,
          [0, durationInFrames - 20, durationInFrames],
          [0.8, 0.8, 0],
          clamp,
        )}
      />
      <Sequence name="Heaviest photo" durationInFrames={S1}>
        <Dec23 />
        <Caption lines={["i showed AI my", "heaviest photo"]} size={76} top={230} />
        <Tag text="Dec 2023 · 247 lbs" top={1480} />
      </Sequence>
      <Sequence name="Deep Dive" from={S1} durationInFrames={S2 - S1}>
        <DeepDiveClip />
      </Sequence>
      <Sequence name="Verdict backdrop" from={S2} durationInFrames={S4 - S2}>
        <Dec23 dim />
      </Sequence>
      <Sequence name="Honest" from={S2} durationInFrames={S3 - S2}>
        <Caption lines={["then it got honest"]} size={72} top={330} />
        <VerdictCard
          icon="✦"
          iconColor="#111"
          header="Coach"
          body="Leaning out—not more shoulder work—is what will most change your silhouette."
        />
      </Sequence>
      <Sequence name="Plan" from={S3} durationInFrames={S4 - S3}>
        <Caption lines={["the plan was simple"]} size={72} top={330} />
        <VerdictCard
          icon="◎"
          iconColor="#111"
          header="Two-week focus"
          body="Prioritize consistent protein logging and a modest, repeatable calorie structure; don't chase aggressive dieting."
        />
      </Sequence>
      <Sequence name="Timeline" from={S4} durationInFrames={S5 - S4}>
        <TimelineRun />
      </Sequence>
      <Sequence name="Payoff" from={S5}>
        <Payoff />
      </Sequence>
    </AbsoluteFill>
  );
};
