export type QuestView = {
  id: string;
  title: string;
  value: number;
  target: number;
  done: boolean;
  xp: number;
};

export type HabitSummary = {
  today: string;
  practiceMinutes: number;
  dailyGoalMinutes: number;
  goalDone: boolean;
  streak: number;
  longestStreak: number;
  freezes: number;
  quests: QuestView[];
};
