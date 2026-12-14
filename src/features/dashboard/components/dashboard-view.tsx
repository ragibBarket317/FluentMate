import { requireSessionUser } from "@/server/auth/session";
import { ContinueBanner } from "@/features/course/components/level-map/continue-banner";
import { getLevelMap } from "@/features/course/queries";
import { DailyGoalCard } from "@/features/habits/components/daily-goal-card";
import { QuestCard } from "@/features/habits/components/quest-card";
import { StreakCard } from "@/features/habits/components/streak-card";
import { getMyHabitSummary } from "@/features/habits/queries";
import { PracticePointsCard } from "./practice-points-card";
import { WelcomeCard } from "./welcome-card";
import { XpCard } from "./xp-card";

export async function DashboardView() {
  const user = await requireSessionUser();
  const [levelMap, habits] = await Promise.all([getLevelMap(), getMyHabitSummary()]);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <WelcomeCard user={user} />
      <div className="grid gap-6 md:grid-cols-2">
        <DailyGoalCard summary={habits} />
        <StreakCard summary={habits} />
      </div>
      <ContinueBanner levelMap={levelMap} />
      <QuestCard quests={habits.quests} />
      <div className="grid gap-6 md:grid-cols-2">
        <XpCard totalXp={user.totalXp} />
        <PracticePointsCard practicePoints={user.practicePoints} />
      </div>
    </div>
  );
}
