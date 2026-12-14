import { cn } from "@/lib/cn";

type ChoiceOptionsProps = {
  options: string[];
  selectedIndex: number | undefined;
  correctIndex: number;
  isChecked: boolean;
  onSelect: (index: number) => void;
};

export function ChoiceOptions({ options, selectedIndex, correctIndex, isChecked, onSelect }: ChoiceOptionsProps) {
  return (
    <div role="radiogroup" className="grid gap-3">
      {options.map((option, index) => {
        const isSelected = selectedIndex === index;
        const showCorrect = isChecked && index === correctIndex;
        const showWrong = isChecked && isSelected && index !== correctIndex;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={isChecked}
            onClick={() => onSelect(index)}
            className={cn(
              "rounded-lg border-2 border-border bg-card px-4 py-3 text-left font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              !isChecked && "hover:border-primary/60",
              isSelected && !isChecked && "border-primary bg-primary/10",
              showCorrect && "border-success bg-success/15",
              showWrong && "border-destructive bg-destructive/15",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
