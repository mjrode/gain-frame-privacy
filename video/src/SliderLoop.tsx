import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// compare.mp4 is the Compare screen recording at 1080x2340, 30fps.
// The photo pair sits roughly between y=700 and y=1790 of the recording.
const SRC = staticFile("rec/compare.mp4");
// In slider mode the photo spans roughly x 100-950, y 700-1790.
const CROP_LEFT = 100;
const CROP_TOP = 700;
const CROP_WIDTH = 850;
const CROP_HEIGHT = 1090;
const CARD_WIDTH = 900;
const CARD_SCALE = CARD_WIDTH / CROP_WIDTH;
const START_S = 7.8;

const FONT =
  '"SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif';

const PopText: React.FC<{
  text: string;
  size: number;
  top: number;
  color?: string;
}> = ({ text, size, top, color = "#fff" }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={text}
      style={{
        position: "absolute",
        top,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.05,
        letterSpacing: -1,
        whiteSpace: "pre-line",
        color,
        textShadow: "0 6px 30px rgba(0,0,0,0.55)",
        opacity: interpolate(frame, [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 8], [1.35, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 12 }),
          output: "perceptual-scale",
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

const CroppedCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Photo card"
      style={{
        position: "absolute",
        left: (1080 - CARD_WIDTH) / 2,
        top: 400,
        width: CARD_WIDTH,
        height: CROP_HEIGHT * CARD_SCALE,
        overflow: "hidden",
        borderRadius: 36,
        boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        scale: interpolate(frame, [0, durationInFrames], [1, 1.06], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Video
        name="Compare recording (card)"
        src={SRC}
        muted
        style={{
          position: "absolute",
          width: 1080 * CARD_SCALE,
          top: -CROP_TOP * CARD_SCALE,
          left: -CROP_LEFT * CARD_SCALE,
        }}
      />
    </Interactive.Div>
  );
};

export const SliderLoop: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      {/* Blurred, darkened copy of the same recording fills the frame */}
      <Sequence name="Background" trimBefore={START_S * fps}>
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Video
            name="Compare recording (blur)"
            src={SRC}
            muted
            style={{
              position: "absolute",
              width: 2400,
              left: -660,
              top: -1700,
              filter: "blur(60px) brightness(0.45)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence name="Slider card" trimBefore={START_S * fps}>
        <CroppedCard />
      </Sequence>

      <Sequence name="Hook">
        <PopText text={"same mirror.\n19 months."} size={92} top={200} />
      </Sequence>

      <Sequence name="Score reveal" from={3.4 * fps}>
        <PopText text="46 → 78" size={170} top={1300} />
      </Sequence>
    </AbsoluteFill>
  );
};
