import { build, choice, listen, speak } from "@/content/helpers";
import type { ContentModule } from "@/content/types";

// Revision of modules 1 to 3: daily routine, do/does questions, how often.
export const revisionOne: ContentModule = {
  slug: "l2-r1-revision",
  title: "Revision 1",
  banglaTitle: "ঝালিয়ে নাও: প্রথম ৩ মডিউল",
  goal: "রুটিন, don't/doesn't, Do/Does আর frequency শব্দ একসাথে ঝালিয়ে নিতে পারবে",
  lessons: [
    {
      slug: "l2-r1-l1-routine-review",
      kind: "lesson",
      title: "Review: daily routine",
      banglaTitle: "ঝালাই: রোজকার কাজ",
      concept: {
        story: [
          "I/you/we/they-এর সাথে verb-এর সাধারণ রূপ, he/she/it-এর সাথে s বা es: works, goes, studies, has।",
          "সময়ের আগে at, দিনের ভাগের আগে in the, দিনের নামের আগে on। গল্প বলতে first, then, finally।",
        ],
        pattern: [
          { label: "Positive", formula: "I work / She works", example: "He goes to work at nine." },
          { label: "Time", formula: "at + time, in the + morning, on + day", example: "We relax on Fridays." },
        ],
        examples: [
          { en: "First, I wake up. Then, I have breakfast.", bn: "প্রথমে ঘুম থেকে উঠি। তারপর নাস্তা করি।" },
          { en: "She studies in the evening.", bn: "সে সন্ধ্যায় পড়ে।" },
        ],
      },
      questions: [
        choice("My brother ___ at a bank.", ["work", "works", "working"], 1, "brother = he → works।"),
        choice("She ___ English every night.", ["study", "studys", "studies"], 2, "study → studies।"),
        choice("I wake up ___ six ___ the morning.", ["at / in", "in / at", "on / in"], 0, "সময় = at, দিনের ভাগ = in।"),
        choice("'নাস্তা করা' =", ["eat breakfast", "have breakfast", "make breakfast"], 1, "have breakfast।"),
        build("সে সাতটায় কাজে যায়।", ["He goes to work at seven.", "She goes to work at seven."], "goes to work at seven।"),
        build("প্রথমে আমি গোসল করি।", ["First, I take a shower.", "First I take a shower."], "First, I take a shower।"),
        listen("First, I wake up. Then, I have breakfast. Finally, I go to work.", "What does the speaker do last?", ["Wakes up", "Has breakfast", "Goes to work"], 2, "Finally, I go to work।"),
        speak("My mother wakes up at five and cooks breakfast.", "আমার মা পাঁচটায় উঠে নাস্তা বানান।"),
      ],
    },
    {
      slug: "l2-r1-l2-do-does-review",
      kind: "lesson",
      title: "Review: don't, doesn't, do, does",
      banglaTitle: "ঝালাই: না আর প্রশ্ন",
      concept: {
        story: [
          "না বলতে don't (I/you/we/they) বা doesn't (he/she/it), আর প্রশ্নে Do বা Does সামনে। দুই ক্ষেত্রেই পরের verb সাধারণ রূপে।",
          "ছোট উত্তর: Yes, I do. / No, she doesn't।",
        ],
        pattern: [
          { label: "Negative", formula: "don't / doesn't + verb", example: "She doesn't work on Fridays." },
          { label: "Question", formula: "Do / Does + subject + verb?", example: "Do you live here?" },
        ],
        examples: [
          { en: "Does he drink coffee? No, he doesn't.", bn: "সে কি কফি খায়? না, খায় না।" },
          { en: "Where do you work?", bn: "তুমি কোথায় কাজ করো?" },
        ],
      },
      questions: [
        choice("He ___ drink coffee.", ["don't", "doesn't", "isn't"], 1, "he → doesn't।"),
        choice("___ she work here?", ["Do", "Does", "Is"], 1, "she → Does।"),
        choice("She doesn't ___ meat.", ["eat", "eats", "eating"], 0, "doesn't-এর পরে সাধারণ verb।"),
        choice("'Do you live here?' — No:", ["No, I don't.", "No, I doesn't.", "No, I'm not."], 0, "I → don't।"),
        build("আমি কফি খাই না।", ["I don't drink coffee.", "I do not drink coffee."], "I + don't + drink coffee।"),
        build("তুমি কোথায় থাকো?", ["Where do you live?"], "Where + do + you + live?"),
        listen("Does your sister work? No, she doesn't. She's a student.", "What is the sister?", ["A teacher", "A student", "A doctor"], 1, "She's a student।"),
        speak("Do you work here? No, I don't. I work at a bank.", "তুমি কি এখানে কাজ করো? না। আমি একটা ব্যাংকে কাজ করি।"),
      ],
    },
    {
      slug: "l2-r1-l3-how-often-review",
      kind: "lesson",
      title: "Review: how often",
      banglaTitle: "ঝালাই: কতবার",
      concept: {
        story: [
          "always, usually, often, sometimes, rarely, never: সাধারণ verb-এর আগে বসে, কিন্তু am/is/are-এর পরে।",
          "সংখ্যা দিয়ে: once a week, twice a month, three times a year। প্রশ্ন: How often do you…?",
        ],
        pattern: [
          { label: "Position", formula: "I always work. / I am always busy.", example: "She never eats meat." },
          { label: "Times", formula: "once / twice / number + times + a week", example: "We meet twice a week." },
        ],
        examples: [
          { en: "How often do you exercise? Three times a week.", bn: "কতবার ব্যায়াম করো? সপ্তাহে তিনবার।" },
          { en: "He is never late.", bn: "সে কখনো দেরি করে না।" },
        ],
      },
      questions: [
        choice("I ___ drink tea in the morning.", ["always", "am always", "always am"], 0, "সাধারণ verb-এর আগে।"),
        choice("She ___ late.", ["is never", "never is", "never are"], 0, "be-verb-এর পরে।"),
        choice("'সপ্তাহে দুইবার' =", ["twice a week", "two time a week", "once two week"], 0, "twice a week।"),
        choice("How often ___ he travel?", ["do", "does", "is"], 1, "he → does।"),
        build("আমি প্রায়ই দেরি করে কাজ করি।", ["I often work late."], "often + work late।"),
        build("তুমি কতবার ব্যায়াম করো?", ["How often do you exercise?"], "How often + do + you + exercise?"),
        listen("I play football three times a week.", "How often does the speaker play?", ["Once a week", "Three times a week", "Every day"], 1, "three times a week।"),
        speak("I usually exercise twice a week and I never skip breakfast.", "আমি সাধারণত সপ্তাহে দুইবার ব্যায়াম করি আর কখনো নাস্তা বাদ দিই না।"),
      ],
    },
    {
      slug: "l2-r1-boss",
      kind: "boss",
      title: "Boss: Revision 1",
      banglaTitle: "বস ফাইট: প্রথম ৩ মডিউল",
      concept: null,
      questions: [
        choice("My sister ___ at a hospital.", ["work", "works", "working"], 1, "sister = she → works।"),
        choice("He ___ eat fish.", ["don't", "doesn't", "isn't"], 1, "he → doesn't।"),
        choice("___ they live in Dhaka?", ["Do", "Does", "Are"], 0, "they → Do।"),
        choice("She is ___ happy.", ["always", "always is", "is always"], 0, "am/is/are-এর পরে always বসে: She is always happy।"),
        choice("Which is correct?", ["She doesn't works.", "She doesn't work.", "She don't work."], 1, "doesn't-এর পরে সাধারণ verb।"),
        build("আমি ছয়টায় ঘুম থেকে উঠি।", ["I wake up at six."], "I + wake up + at six।"),
        build("সে কখনো কফি খায় না।", ["He never drinks coffee.", "She never drinks coffee."], "never + drinks।"),
        build("তুমি কতবার ইমেইল দেখো?", ["How often do you check your email?"], "How often + do + you + check your email?"),
        listen("Does he work on Fridays? No, he doesn't. He usually relaxes at home.", "What does he usually do on Fridays?", ["Works", "Relaxes at home", "Goes out"], 1, "relaxes at home।"),
        speak("I usually wake up at six. I don't drink coffee. I exercise twice a week.", "আমি সাধারণত ছয়টায় উঠি। কফি খাই না। সপ্তাহে দুইবার ব্যায়াম করি।"),
      ],
    },
  ],
};
