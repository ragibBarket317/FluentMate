import type { VocabularyItem } from "@/content/types";
import { Card } from "@/components/ui/card";
import { WordPlayButton } from "./word-play-button";

type VocabularyCardProps = {
  vocabulary: VocabularyItem[];
};

export function VocabularyCard({ vocabulary }: VocabularyCardProps) {
  return (
    <Card className="space-y-3">
      <h2 className="font-semibold text-primary">New words</h2>
      {vocabulary.map((item) => (
        <div key={item.word} className="flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0">
          <div>
            <p className="font-medium">{item.word}</p>
            <p className="bangla text-sm text-muted-foreground">{item.bn}</p>
          </div>
          <WordPlayButton word={item.word} />
        </div>
      ))}
    </Card>
  );
}
