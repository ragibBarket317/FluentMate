import { toPracticeMinutes, type ActivityCounters } from "./activity";

export type QuestMetric = "practiceMinutes" | "lessonsPassed" | "perfectLessons" | "speakCorrect" | "buildCorrect" | "listenCorrect";

export type QuestDefinition = {
  id: string;
  title: string;
  metric: QuestMetric;
  target: number;
};

export const QUESTS_PER_DAY = 3;

const questPool: QuestDefinition[] = [
  { id: "practice-20", title: "২০ মিনিট প্র্যাকটিস করো, মোবাইল স্ক্রল না 📵", metric: "practiceMinutes", target: 20 },
  { id: "practice-30", title: "৩০ মিনিট English জিম করো 🏋️", metric: "practiceMinutes", target: 30 },
  { id: "lessons-1", title: "১টা লেসন পাস করো", metric: "lessonsPassed", target: 1 },
  { id: "lessons-2", title: "২টা লেসন পাস করো, ডাবল ধামাকা!", metric: "lessonsPassed", target: 2 },
  { id: "perfect-1", title: "একটা লেসনে ১০০% পাও, একটাও ভুল না 🎯", metric: "perfectLessons", target: 1 },
  { id: "speak-3", title: "৩টা বাক্য জোরে বলে পাস করো, প্রতিবেশী শুনুক 🎤", metric: "speakCorrect", target: 3 },
  { id: "speak-5", title: "৫টা স্পিকিং চ্যালেঞ্জ জেতো", metric: "speakCorrect", target: 5 },
  { id: "build-3", title: "৩টা বাংলা বাক্য ঠিকঠাক English বানাও", metric: "buildCorrect", target: 3 },
  { id: "build-5", title: "৫টা বাক্য বানাও, মাথার জিম 🧠", metric: "buildCorrect", target: 5 },
  { id: "listen-3", title: "৩টা অডিও শুনে ঠিক উত্তর দাও 🎧", metric: "listenCorrect", target: 3 },
];

export function findQuest(questId: string): QuestDefinition | undefined {
  return questPool.find((quest) => quest.id === questId);
}

function hashText(text: string): number {
  let hash = 0;
  for (const character of text) {
    hash = (hash * 31 + character.charCodeAt(0)) % 1_000_003;
  }
  return hash;
}

// Same date → same quests, so the list doesn't change when the page reloads.
// Quests of one day always measure different things.
export function pickDailyQuests(dateKey: string): QuestDefinition[] {
  const picked: QuestDefinition[] = [];
  let index = hashText(dateKey) % questPool.length;
  while (picked.length < QUESTS_PER_DAY) {
    const quest = questPool[index];
    if (!picked.some((pickedQuest) => pickedQuest.metric === quest.metric)) {
      picked.push(quest);
    }
    index = (index + 7) % questPool.length;
  }
  return picked;
}

export function getQuestValue(quest: QuestDefinition, counters: ActivityCounters): number {
  if (quest.metric === "practiceMinutes") {
    return toPracticeMinutes(counters.practiceSeconds);
  }
  return counters[quest.metric];
}

export function isQuestDone(quest: QuestDefinition, counters: ActivityCounters): boolean {
  return getQuestValue(quest, counters) >= quest.target;
}
