import { levelOne } from "./levels/level-1";
import { levelTwo } from "./levels/level-2";
import type { ContentLevel } from "./types";

// Levels without modules are on the roadmap; their content is added level by level.
function upcomingLevel(number: number, title: string, banglaTitle: string, cefr: string): ContentLevel {
  return { number, slug: `level-${number}`, title, banglaTitle, cefr, modules: [] };
}

export const course: ContentLevel[] = [
  levelOne,
  levelTwo,
  upcomingLevel(3, "Past stories", "কালকে কী হলো", "A2"),
  upcomingLevel(4, "Plans & future", "কাল কী করব", "A2"),
  upcomingLevel(5, "Experience", "আমি করেছি", "A2"),
  upcomingLevel(6, "Real talk", "বাস্তব কথোপকথন", "A2"),
  upcomingLevel(7, "Tell a story", "গল্প বলা", "B1"),
  upcomingLevel(8, "If and when", "যদি আর যখন", "B1"),
  upcomingLevel(9, "Work English", "অফিসের ইংরেজি", "B1"),
  upcomingLevel(10, "Discuss & debate", "আলোচনা আর তর্ক", "B2"),
  upcomingLevel(11, "Present & persuade", "প্রেজেন্টেশন", "B2"),
  upcomingLevel(12, "Fluent me", "ফ্লুয়েন্ট আমি", "B2"),
];
