import { notFound } from "next/navigation";
import { SpeechSettingsProvider } from "@/features/settings/components/speech-settings-provider";
import { getMySpeechSettings } from "@/features/settings/queries";
import { getExamIntro } from "../queries";
import { ExamRunner } from "./exam-runner";

type ExamLoaderProps = {
  params: Promise<{ levelNumber: string }>;
};

export async function ExamLoader({ params }: ExamLoaderProps) {
  const levelNumber = Number((await params).levelNumber);
  if (!Number.isInteger(levelNumber)) {
    notFound();
  }
  const [intro, speechSettings] = await Promise.all([getExamIntro(levelNumber), getMySpeechSettings()]);
  return (
    <SpeechSettingsProvider settings={speechSettings}>
      <ExamRunner intro={intro} />
    </SpeechSettingsProvider>
  );
}
