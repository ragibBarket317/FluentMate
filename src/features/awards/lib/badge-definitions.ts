// Lifetime numbers that badges are checked against.
export type BadgeStats = {
  lessonsPassed: number;
  bossesBeaten: number;
  levelsCompleted: number;
  perfectLessons: number;
  speakCorrect: number;
  buildCorrect: number;
  practiceMinutes: number;
  longestStreak: number;
  totalXp: number;
};

export type BadgeIcon = "footprints" | "sword" | "crown" | "target" | "mic" | "pen" | "flame" | "zap" | "clock" | "trophy";

export type BadgeDefinition = {
  id: string;
  name: string;
  description: string;
  icon: BadgeIcon;
  isEarned: (stats: BadgeStats) => boolean;
};

export const badgeDefinitions: BadgeDefinition[] = [
  { id: "first-step", name: "First step", description: "প্রথম লেসন পাস! যাত্রা শুরু 👣", icon: "footprints", isEarned: (stats) => stats.lessonsPassed >= 1 },
  { id: "boss-slayer", name: "Boss slayer", description: "প্রথম বসকে হারিয়েছ ⚔️", icon: "sword", isEarned: (stats) => stats.bossesBeaten >= 1 },
  { id: "boss-hunter", name: "Boss hunter", description: "৫টা বস ধরাশায়ী!", icon: "sword", isEarned: (stats) => stats.bossesBeaten >= 5 },
  { id: "level-1-hero", name: "Level 1 hero", description: "পুরো লেভেল ১ শেষ। ফাউন্ডেশন পাকা 🏗️", icon: "crown", isEarned: (stats) => stats.levelsCompleted >= 1 },
  { id: "sharp-shooter", name: "Sharp shooter", description: "একটা লেসনে ১০০%, একটাও মিস না 🎯", icon: "target", isEarned: (stats) => stats.perfectLessons >= 1 },
  { id: "perfectionist", name: "Perfectionist", description: "১০টা লেসনে ১০০%!", icon: "target", isEarned: (stats) => stats.perfectLessons >= 10 },
  { id: "brave-mic", name: "Brave mic", description: "১০টা বাক্য জোরে বলেছ। লজ্জা? সেটা কী? 🎤", icon: "mic", isEarned: (stats) => stats.speakCorrect >= 10 },
  { id: "chatterbox", name: "Chatterbox", description: "১০০টা বাক্য বলা শেষ। বকবক মাস্টার!", icon: "mic", isEarned: (stats) => stats.speakCorrect >= 100 },
  { id: "sentence-builder", name: "Sentence builder", description: "৫০টা বাক্য নিজে বানিয়েছ ✍️", icon: "pen", isEarned: (stats) => stats.buildCorrect >= 50 },
  { id: "streak-3", name: "On fire", description: "টানা ৩ দিন গোল পূরণ 🔥", icon: "flame", isEarned: (stats) => stats.longestStreak >= 3 },
  { id: "streak-7", name: "Week warrior", description: "টানা ৭ দিন! এক সপ্তাহ নো ফাঁকি", icon: "flame", isEarned: (stats) => stats.longestStreak >= 7 },
  { id: "streak-30", name: "Unstoppable", description: "টানা ৩০ দিন! তুমি এখন অফিশিয়ালি সিরিয়াস 😎", icon: "flame", isEarned: (stats) => stats.longestStreak >= 30 },
  { id: "xp-500", name: "XP collector", description: "৫০০ XP জমেছে ⚡", icon: "zap", isEarned: (stats) => stats.totalXp >= 500 },
  { id: "practice-10h", name: "Ten hours", description: "মোট ১০ ঘণ্টা প্র্যাকটিস। নেটফ্লিক্স হিংসা করছে ⏰", icon: "clock", isEarned: (stats) => stats.practiceMinutes >= 600 },
];

export function getNewlyEarnedBadges(stats: BadgeStats, earnedIds: Set<string>): BadgeDefinition[] {
  return badgeDefinitions.filter((badge) => !earnedIds.has(badge.id) && badge.isEarned(stats));
}
