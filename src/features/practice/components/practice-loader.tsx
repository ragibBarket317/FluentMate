import { SpeechSettingsProvider } from "@/features/settings/components/speech-settings-provider";
import { getMySpeechSettings } from "@/features/settings/queries";
import { getMyPracticeSet } from "../queries";
import { PracticePlayer } from "./practice-player";

type PracticeLoaderProps = {
  params: Promise<{ setId: string }>;
};

export async function PracticeLoader({ params }: PracticeLoaderProps) {
  const { setId } = await params;
  const [practiceSet, speechSettings] = await Promise.all([getMyPracticeSet(setId), getMySpeechSettings()]);
  return (
    <SpeechSettingsProvider settings={speechSettings}>
      <PracticePlayer key={setId} practiceSet={practiceSet} />
    </SpeechSettingsProvider>
  );
}
