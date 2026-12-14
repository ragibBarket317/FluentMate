import { getPlayableLesson } from "@/features/lesson/queries";
import { SpeechSettingsProvider } from "@/features/settings/components/speech-settings-provider";
import { getMySpeechSettings } from "@/features/settings/queries";
import { LessonPlayer } from "./lesson-player/lesson-player";

type LessonLoaderProps = {
  params: Promise<{ lessonSlug: string }>;
};

export async function LessonLoader({ params }: LessonLoaderProps) {
  const { lessonSlug } = await params;
  const [playable, speechSettings] = await Promise.all([getPlayableLesson(lessonSlug), getMySpeechSettings()]);
  return (
    <SpeechSettingsProvider settings={speechSettings}>
      <LessonPlayer key={lessonSlug} playable={playable} />
    </SpeechSettingsProvider>
  );
}
