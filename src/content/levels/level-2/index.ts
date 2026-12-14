import type { ContentLevel } from "@/content/types";
import { moduleDailyRoutine } from "./module-1-daily-routine";
import { moduleDoYou } from "./module-2-do-you";
import { moduleHowOften } from "./module-3-how-often";
import { revisionOne } from "./revision-1";

export const levelTwo: ContentLevel = {
  number: 2,
  slug: "level-2-daily-life",
  title: "Daily life",
  banglaTitle: "আজকের দিন",
  cefr: "A1",
  modules: [moduleDailyRoutine, moduleDoYou, moduleHowOften, revisionOne],
};
