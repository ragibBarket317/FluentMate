import { build, choice, listen, speak } from "@/content/helpers";
import type { ContentModule } from "@/content/types";

// Revision of modules 1 to 3: am/is/are, this/that and my/your.
export const revisionOne: ContentModule = {
  slug: "l1-r1-revision",
  title: "Revision 1",
  banglaTitle: "ঝালিয়ে নাও: প্রথম ৩ মডিউল",
  goal: "am/is/are, this/that আর my/your একসাথে ঝালিয়ে নিতে পারবে",
  lessons: [
    {
      slug: "l1-r1-l1-be-review",
      kind: "lesson",
      title: "Review: am, is, are",
      banglaTitle: "ঝালাই: am / is / are",
      concept: {
        story: [
          "I-এর সাথে am, he/she/it-এর সাথে is, you/we/they-এর সাথে are। না বলতে not, প্রশ্ন করতে সামনে আনো।",
          "ভুল হলে ঘাবড়িও না, ভুল থেকেই তো মাথায় বসে 😄",
        ],
        pattern: [
          { label: "Positive", formula: "I am / He is / They are", example: "She is a doctor." },
          { label: "Negative", formula: "… not", example: "We aren't late." },
          { label: "Question", formula: "Am/Is/Are + subject …?", example: "Are you ready?" },
        ],
        examples: [
          { en: "I'm a developer.", bn: "আমি একজন ডেভেলপার।" },
          { en: "Is he at the office?", bn: "সে কি অফিসে?" },
        ],
      },
      questions: [
        choice("My brother ___ a banker.", ["am", "is", "are"], 1, "একজন মানুষ = is।"),
        choice("They ___ my colleagues.", ["is", "am", "are"], 2, "they → are।"),
        choice("I ___ tired today.", ["am", "is", "are"], 0, "I → am।"),
        build("সে আমার বন্ধু না।", ["She isn't my friend.", "She is not my friend.", "He isn't my friend.", "He is not my friend.", "She's not my friend.", "He's not my friend."], "is not = isn't।"),
        build("তুমি কি প্রস্তুত?", ["Are you ready?"], "Are + you + ready?"),
        listen("We aren't at home. We're at the office.", "Where are they?", ["At home", "At the office", "At the shop"], 1, "We're at the office।"),
        choice("'Is she a teacher?' — No:", ["No, she isn't.", "No, she aren't.", "No, she not."], 0, "she → isn't।"),
        speak("I am not tired. I am ready to learn.", "আমি ক্লান্ত না। আমি শেখার জন্য প্রস্তুত।"),
      ],
    },
    {
      slug: "l1-r1-l2-this-that-review",
      kind: "lesson",
      title: "Review: this, that, plurals",
      banglaTitle: "ঝালাই: this / that / a / an",
      concept: {
        story: [
          "কাছে হলে this/these, দূরে হলে that/those। একটা হলে is, অনেক হলে are।",
          "a/an নির্ভর করে আওয়াজের উপর: an apple, a university। একের বেশি হলে s বা es লাগাও।",
        ],
        pattern: [
          { label: "One", formula: "This/That + is + a/an …", example: "This is an idea." },
          { label: "Many", formula: "These/Those + are + plural", example: "Those are boxes." },
        ],
        examples: [
          { en: "That's a good idea.", bn: "ওটা একটা ভালো আইডিয়া।" },
          { en: "These are my keys.", bn: "এগুলো আমার চাবি।" },
        ],
      },
      questions: [
        choice("___ engineer", ["a", "an"], 1, "engineer স্বরধ্বনি দিয়ে শুরু।"),
        choice("One watch, two ___", ["watchs", "watches", "watchies"], 1, "ch দিয়ে শেষ, তাই es।"),
        choice("___ are my notebooks. (কাছে)", ["This", "These", "That"], 1, "কাছে + অনেক = these।"),
        choice("___ is my office. (দূরে)", ["This", "That", "These"], 1, "দূরে + একটা = that।"),
        build("এগুলো কী?", ["What are these?"], "What + are + these?"),
        build("ওটা একটা নতুন অ্যাপ।", ["That is a new app.", "That's a new app."], "That + is + a new app।"),
        listen("Those are not my shoes.", "What did you hear?", ["Those are my shoes.", "Those are not my shoes.", "This is not my shoe."], 1, "those = ওগুলো।"),
        speak("These are my keys and that is my bag.", "এগুলো আমার চাবি আর ওটা আমার ব্যাগ।"),
      ],
    },
    {
      slug: "l1-r1-l3-my-your-review",
      kind: "lesson",
      title: "Review: my, your, family",
      banglaTitle: "ঝালাই: my / your / 's",
      concept: {
        story: [
          "my, your, his, her, its, our, their বসে জিনিসের আগে। নামের সাথে 's লাগালে '-এর' হয়।",
          "their / there / they're আর its / it's গুলিয়ে ফেলো না!",
        ],
        pattern: [
          { label: "Owner", formula: "my / your / his / her / our / their + noun", example: "Her office is big." },
          { label: "Name", formula: "name + 's + noun", example: "Karim's laptop" },
        ],
        examples: [
          { en: "My parents are teachers.", bn: "আমার বাবা-মা শিক্ষক।" },
          { en: "Is this Nila's bag?", bn: "এটা কি নীলার ব্যাগ?" },
        ],
      },
      questions: [
        choice("Rina is my sister. ___ husband is a doctor.", ["His", "Her", "Their"], 1, "Rina মেয়ে = her।"),
        choice("We love ___ team. (আমাদের)", ["our", "their", "your"], 0, "আমাদের = our।"),
        choice("The cat is drinking ___ milk.", ["it's", "its", "their"], 1, "প্রাণীর = its।"),
        choice("___ late again! (they are)", ["Their", "There", "They're"], 2, "they are = they're।"),
        build("এটা আমার বাবার গাড়ি।", ["This is my father's car.", "It is my father's car.", "It's my father's car.", "That is my father's car.", "That's my father's car."], "father + 's + car।"),
        build("তোমার ভাইয়ের নাম কী?", ["What is your brother's name?", "What's your brother's name?"], "What + is + your brother's name?"),
        listen("My sister's name is Mitu. Her husband is an engineer.", "What is the husband?", ["Teacher", "Engineer", "Doctor"], 1, "an engineer।"),
        speak("My brother's name is Karim. His wife is a teacher.", "আমার ভাইয়ের নাম করিম। তার স্ত্রী একজন শিক্ষক।"),
      ],
    },
    {
      slug: "l1-r1-boss",
      kind: "boss",
      title: "Boss: Revision 1",
      banglaTitle: "বস ফাইট: প্রথম ৩ মডিউল",
      concept: null,
      questions: [
        choice("My parents ___ in Rajshahi.", ["is", "am", "are"], 2, "parents বহুবচন = are।"),
        choice("___ is an easy question. (কাছে)", ["This", "These", "Those"], 0, "একটা + কাছে = this।"),
        choice("Which is correct?", ["She have a laptop.", "Her name is Rina.", "Their is a problem."], 1, "Her name is Rina।"),
        choice("One child, two ___", ["childs", "children", "childrens"], 1, "child → children।"),
        build("সে কি তোমার বোন?", ["Is she your sister?"], "Is + she + your sister?"),
        build("ওগুলো আমাদের নতুন ডেস্ক।", ["Those are our new desks."], "Those + are + our new desks।"),
        build("আমি একজন ডেভেলপার না।", ["I am not a developer.", "I'm not a developer."], "I + am not + a developer।"),
        listen("This is my friend Nila. Her brother is a doctor.", "What is Nila's brother?", ["A teacher", "A doctor", "A banker"], 1, "Her brother is a doctor।"),
        choice("What is that? — ___ an umbrella.", ["It's", "They're"], 0, "একটা জিনিস = it's।"),
        speak("This is my sister. Her name is Mitu. She is a teacher.", "এ আমার বোন। ওর নাম মিতু। সে একজন শিক্ষক।"),
      ],
    },
  ],
};
