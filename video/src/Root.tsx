import { Composition } from "remotion";
import { BeforeAfter } from "./BeforeAfter";
import { STITCH_DURATION, StitchCut } from "./StitchCut";
import { EPISODES, EXCUSE_SERIES_DURATION, ExcuseEpisode } from "./ExcuseSeries";
import { StoryCarousel } from "./StoryCarousel";
import { STORY_DURATION, StoryCoach } from "./StoryCoach";
import { COACH_DURATION, CoachVerdict } from "./CoachVerdict";
import { Excuse } from "./Excuse";
import { SliderLoop } from "./SliderLoop";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StitchCut"
        component={StitchCut}
        durationInFrames={STITCH_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      {Object.keys(EPISODES).map((id) => (
        <Composition
          key={id}
          id={`Excuse-${id}`}
          component={ExcuseEpisode}
          durationInFrames={EXCUSE_SERIES_DURATION}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ id }}
        />
      ))}
      <Composition
        id="StoryCarousel"
        component={StoryCarousel}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ slide: 1 }}
      />
      <Composition
        id="StoryCoach"
        component={StoryCoach}
        durationInFrames={STORY_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoachVerdict"
        component={CoachVerdict}
        durationInFrames={COACH_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Excuse"
        component={Excuse}
        durationInFrames={290}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BeforeAfter"
        component={BeforeAfter}
        durationInFrames={290}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SliderLoop"
        component={SliderLoop}
        durationInFrames={162}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
