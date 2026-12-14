import { build, choice, listen, speak } from "@/content/helpers";
import type { ContentModule } from "@/content/types";

// Revision of modules 4 to 6: numbers and time, have/has, can/can't.
export const revisionTwo: ContentModule = {
  slug: "l1-r2-revision",
  title: "Revision 2",
  banglaTitle: "ঝালিয়ে নাও: মডিউল ৪ থেকে ৬",
  goal: "সংখ্যা-সময়, have/has আর can একসাথে ঝালিয়ে নিতে পারবে",
  lessons: [
    {
      slug: "l1-r2-l1-numbers-time-review",
      kind: "lesson",
      title: "Review: numbers & time",
      banglaTitle: "ঝালাই: সংখ্যা, সময়, দিন",
      concept: {
        story: [
          "-teen আর -ty গুলিও না: thirteen (১৩), thirty (৩০)। বয়স বলতে I am 28 years old।",
          "সময়ের আগে at, দিনের আগে on: at 5 p.m. on Friday। দাম জানতে How much?",
        ],
        pattern: [
          { label: "Age", formula: "I am + number + years old", example: "I am twenty-six years old." },
          { label: "Day and time", formula: "on + day, at + time", example: "The call is on Monday at ten." },
        ],
        examples: [
          { en: "It's eight forty-five.", bn: "আটটা পঁয়তাল্লিশ বাজে।" },
          { en: "How much is this? It's two hundred taka.", bn: "এটার দাম কত? দুইশো টাকা।" },
        ],
      },
      questions: [
        choice("16 =", ["sixty", "sixteen", "six-ten"], 1, "-teen = ১৩–১৯।"),
        choice("The meeting is ___ Tuesday ___ 2 p.m.", ["on / at", "at / on", "in / on"], 0, "দিন = on, সময় = at।"),
        listen("fifty", "Which number?", ["15", "50", "5"], 1, "-ty = দশক।"),
        listen("The class is on Thursday at nine fifteen.", "When is the class?", ["Thursday 9:15", "Thursday 9:50", "Tuesday 9:15"], 0, "Thursday, nine fifteen।"),
        build("আমার বয়স ত্রিশ।", ["I am thirty.", "I'm thirty.", "I am 30.", "I'm 30.", "I am thirty years old.", "I'm thirty years old.", "I am 30 years old.", "I'm 30 years old."], "I am + thirty।"),
        build("কয়টা বাজে?", ["What time is it?"], "What time + is + it?"),
        build("এটার দাম কত?", ["How much is it?", "How much is this?"], "How much + is + it?"),
        speak("The meeting is on Wednesday at three p.m.", "মিটিং বুধবার বিকাল তিনটায়।"),
      ],
    },
    {
      slug: "l1-r2-l2-have-review",
      kind: "lesson",
      title: "Review: have & has",
      banglaTitle: "ঝালাই: have / has",
      concept: {
        story: [
          "I/you/we/they-এর সাথে have, he/she/it-এর সাথে has। না বলতে don't/doesn't, আর এদের পরে সবসময় have।",
          "প্রশ্নে Do/Does সামনে বসে, বাকিটা have-ই থাকে।",
        ],
        pattern: [
          { label: "Positive", formula: "I have / She has", example: "He has a new job." },
          { label: "Negative", formula: "don't / doesn't + have", example: "She doesn't have time." },
          { label: "Question", formula: "Do/Does + subject + have …?", example: "Does he have a car?" },
        ],
        examples: [
          { en: "We don't have a meeting today.", bn: "আজ আমাদের কোনো মিটিং নেই।" },
          { en: "Do you have a pen?", bn: "তোমার কাছে কলম আছে?" },
        ],
      },
      questions: [
        choice("My manager ___ a new laptop.", ["have", "has", "is"], 1, "manager = he/she = has।"),
        choice("He doesn't ___ a car.", ["has", "have", "having"], 1, "doesn't-এর পরে have।"),
        choice("___ you have a minute?", ["Do", "Does", "Are"], 0, "you → Do।"),
        choice("'আমি ক্ষুধার্ত' =", ["I have hungry.", "I am hungry.", "I has hungry."], 1, "অবস্থা = am।"),
        build("আমার কোনো প্রশ্ন নেই।", ["I don't have any questions.", "I don't have a question.", "I do not have any questions.", "I do not have a question."], "I + don't have + any questions।"),
        build("ওর (মেয়ের) কি ভাই আছে?", ["Does she have a brother?", "Does she have any brothers?"], "Does + she + have + a brother?"),
        listen("My sister has a cat. It has white ears.", "What does the cat have?", ["White ears", "Black ears", "A long tail"], 0, "white ears।"),
        speak("She doesn't have a car, but she has a bike.", "ওর গাড়ি নেই, কিন্তু একটা বাইক আছে।"),
      ],
    },
    {
      slug: "l1-r2-l3-can-review",
      kind: "lesson",
      title: "Review: can & can't",
      banglaTitle: "ঝালাই: can / can't",
      concept: {
        story: [
          "can সবার সাথে একই, আর পরে সাধারণ verb: She can swim। না পারলে can't।",
          "অনুরোধে Can/Could you …, please? আর অনুমতিতে Can I …?",
        ],
        pattern: [
          { label: "Ability", formula: "subject + can / can't + verb", example: "I can't open the file." },
          { label: "Request", formula: "Could you + verb …, please?", example: "Could you help me, please?" },
        ],
        examples: [
          { en: "Can he fix the bug?", bn: "সে কি বাগটা ঠিক করতে পারে?" },
          { en: "Can I sit here?", bn: "এখানে বসতে পারি?" },
        ],
      },
      questions: [
        choice("She can ___ Bangla and English.", ["speaks", "speak", "speaking"], 1, "can + সাধারণ verb।"),
        choice("I ___ hear you. Please speak louder.", ["can't", "don't can", "not can"], 0, "না পারা = can't।"),
        choice("Most polite request:", ["Give me water.", "Could you give me some water, please?", "Water!"], 1, "Could you … please।"),
        choice("'Can you swim?' — No:", ["No, I don't.", "No, I can't.", "No, I can."], 1, "can-এর উত্তরে can't।"),
        build("আমি দ্রুত টাইপ করতে পারি।", ["I can type fast.", "I can type quickly."], "I + can + type fast।"),
        build("সে কি কোড করতে পারে?", ["Can he code?", "Can she code?"], "Can + he + code?"),
        listen("I can't drive, but I can ride a bike.", "What can the speaker do?", ["Drive a car", "Ride a bike", "Fly a plane"], 1, "ride a bike।"),
        speak("Can I ask a question? Could you repeat that, please?", "আমি কি একটা প্রশ্ন করতে পারি? আপনি কি আবার বলবেন, প্লিজ?"),
      ],
    },
    {
      slug: "l1-r2-boss",
      kind: "boss",
      title: "Boss: Revision 2",
      banglaTitle: "বস ফাইট: মডিউল ৪ থেকে ৬",
      concept: null,
      questions: [
        choice("13 =", ["thirty", "thirteen", "three-ten"], 1, "-teen = ১৩–১৯।"),
        choice("My brother ___ two bikes.", ["have", "has", "is"], 1, "brother = he = has।"),
        choice("Make a question: 'She can swim.'", ["She can swim?", "Can she swim?", "Does she can swim?"], 1, "can সামনে আসে।"),
        choice("The deadline is ___ Friday.", ["at", "in", "on"], 2, "দিনের আগে on।"),
        build("আমার সময় নেই।", ["I don't have time.", "I do not have time."], "I + don't have + time।"),
        build("আমি আজ আসতে পারব না।", ["I can't come today.", "I cannot come today."], "I + can't + come today।"),
        build("তোমার বয়স কত?", ["How old are you?"], "How old + are + you?"),
        listen("I don't have a car, but I can drive. The class is at ten thirty.", "What time is the class?", ["10:13", "10:30", "3:10"], 1, "ten thirty = ১০:৩০।"),
        listen("She has a laptop, but she can't open the file.", "What is the problem?", ["No laptop", "Can't open the file", "No time"], 1, "can't open the file।"),
        speak("I have a meeting on Monday at nine, and I can't be late.", "সোমবার নয়টায় আমার মিটিং আছে, আর আমি দেরি করতে পারব না।"),
      ],
    },
  ],
};
