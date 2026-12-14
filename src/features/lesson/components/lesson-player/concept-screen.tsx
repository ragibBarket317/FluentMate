import { Lightbulb } from "lucide-react";
import type { Concept, VocabularyItem } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GeneratePracticeButton } from "@/features/practice/components/generate-practice-button";
import { ListenButtons } from "@/features/lesson/components/questions/listen-buttons";
import { VocabularyCard } from "./vocabulary-card";

type ConceptScreenProps = {
  concept: Concept;
  vocabulary: VocabularyItem[];
  lessonSlug: string;
  onStart: () => void;
};

export function ConceptScreen({ concept, vocabulary, lessonSlug, onStart }: ConceptScreenProps) {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-warning">
          <Lightbulb className="size-5" aria-hidden />
          <h2 className="font-semibold">Concept</h2>
        </div>
        {concept.story.map((paragraph) => (
          <p key={paragraph} className="bangla leading-relaxed">
            {paragraph}
          </p>
        ))}
      </Card>
      <Card className="space-y-3">
        <h2 className="font-semibold text-primary">Pattern</h2>
        {concept.pattern.map((row) => (
          <div key={row.label} className="rounded-lg bg-muted p-3">
            <p className="text-xs uppercase tracking-wider text-accent">{row.label}</p>
            <p className="bangla font-semibold">{row.formula}</p>
            <p className="text-sm text-muted-foreground">e.g. {row.example}</p>
          </div>
        ))}
      </Card>
      <Card className="space-y-3">
        <h2 className="font-semibold text-primary">Examples</h2>
        {concept.examples.map((example) => (
          <div key={example.en} className="flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0">
            <div>
              <p className="font-medium">{example.en}</p>
              <p className="bangla text-sm text-muted-foreground">{example.bn}</p>
            </div>
            <ListenButtons text={example.en} />
          </div>
        ))}
      </Card>
      {vocabulary.length > 0 && <VocabularyCard vocabulary={vocabulary} />}
      <Button size="lg" className="w-full" onClick={onStart}>
        Start practice
      </Button>
      <GeneratePracticeButton lessonSlug={lessonSlug} label="Generate extra practice" />
    </div>
  );
}
