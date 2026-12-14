import { getLevelMap } from "@/features/course/queries";
import { ContinueBanner } from "./continue-banner";
import { LevelSection } from "./level-section";

export async function LevelMapView() {
  const levelMap = await getLevelMap();
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <ContinueBanner levelMap={levelMap} />
      {levelMap.levels.map((level) => (
        <LevelSection key={level.number} level={level} />
      ))}
    </div>
  );
}
