import type { ContentLevel } from "@/content/types";
import { moduleToBe } from "./module-1-to-be";
import { moduleThisThat } from "./module-2-this-that";
import { moduleMyYour } from "./module-3-my-your";
import { moduleNumbersTime } from "./module-4-numbers-time";
import { moduleHaveHas } from "./module-5-have-has";
import { moduleCan } from "./module-6-can";
import { moduleWhQuestions } from "./module-7-wh-questions";
import { revisionOne } from "./revision-1";
import { revisionTwo } from "./revision-2";

export const levelOne: ContentLevel = {
  number: 1,
  slug: "level-1-foundation",
  title: "Foundation",
  banglaTitle: "আমি কে?",
  cefr: "A1",
  modules: [
    moduleToBe,
    moduleThisThat,
    moduleMyYour,
    revisionOne,
    moduleNumbersTime,
    moduleHaveHas,
    moduleCan,
    revisionTwo,
    moduleWhQuestions,
  ],
};
