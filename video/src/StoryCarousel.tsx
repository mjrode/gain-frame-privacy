import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadTikTok } from "@remotion/google-fonts/TikTokSans";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { AFTER, Photo, outline } from "./BeforeAfter";

const { fontFamily: tiktok } = loadTikTok("normal", { weights: ["600"] });
const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["900"],
});

// Photo-mode carousel: render one still per slide with
//   npx remotion still StoryCarousel out/carousel/N.png --props='{"slide":N}'
// Photos are real check-ins from the app's Photos timeline; the Dec 2023
// numbers (247 lbs, ~22%) and the payoff (~13%) come from the app.

const SHADOW = "0 2px 8px rgba(0,0,0,0.65), 0 0 3px rgba(0,0,0,0.7)";

const Line: React.FC<{ text: string; top: number; size?: number }> = ({
  text,
  top,
  size = 66,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 70,
      right: 70,
      textAlign: "center",
      fontFamily: tiktok,
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.18,
      color: "#fff",
      textShadow: SHADOW,
      whiteSpace: "pre-line",
    }}
  >
    {text}
  </div>
);

const CheckIn: React.FC<{ src: string; line: string }> = ({ src, line }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Img
      src={staticFile(`img/carousel/${src}.png`)}
      style={{ position: "absolute", top: 250, left: 0, width: 1080 }}
    />
    <Line text={line} top={1000} />
  </AbsoluteFill>
);

const SLIDES: React.FC[] = [
  // 1. Cover
  () => (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Img
        src={staticFile("img/dec23.png")}
        style={{ position: "absolute", top: 420, left: 0, width: 1080 }}
      />
      <Line text={"18 months of taking\nthe same mirror photo"} top={170} size={74} />
      <Line text="dec 2023 · 247 lbs" top={1490} size={56} />
    </AbsoluteFill>
  ),
  () => <CheckIn src="feb24" line={"2 months in.\nhard to tell day to day"} />,
  () => <CheckIn src="sep24" line={"9 months.\nfinally starting to show"} />,
  () => <CheckIn src="dec24" line={"1 year.\nthe photos kept me honest"} />,
  () => <CheckIn src="mar25" line={"15 months.\nkept showing up"} />,
  () => <CheckIn src="may25" line={"17 months.\nalmost there"} />,
  // 7. Payoff
  () => (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: "1.04" }}>
        <Photo p={AFTER} />
      </AbsoluteFill>
      <Line text={"18 months.\nsame guy."} top={200} size={78} />
      <div
        style={{
          position: "absolute",
          top: 1150,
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
          22% → <span style={{ color: "#51cf66" }}>13%</span>
        </div>
      </div>
    </AbsoluteFill>
  ),
  // 8. The app, soft
  () => (
    <AbsoluteFill style={{ backgroundColor: "#f4f4f2" }}>
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          width: 1080,
          height: 940,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("img/carousel/compare.png")}
          style={{ position: "absolute", width: 1080, top: -660 }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: tiktok,
          fontWeight: 600,
          fontSize: 62,
          lineHeight: 1.2,
          color: "#111",
        }}
      >
        tracked every check-in
        <br />
        with gainframe
      </div>
    </AbsoluteFill>
  ),
];

export const CAROUSEL_SLIDES = SLIDES.length;

export const StoryCarousel: React.FC<{ slide: number }> = ({ slide }) => {
  const S = SLIDES[Math.min(Math.max(slide, 1), SLIDES.length) - 1];
  return <S />;
};
