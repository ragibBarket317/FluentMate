import { ProgressBar } from "@/components/ui/progress-bar";

type ScoreBarProps = {
  label: string;
  value: number;
};

export function ScoreBar({ label, value }: ScoreBarProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold">{Math.round(value)}</span>
      </div>
      <ProgressBar value={value} max={100} label={label} />
    </div>
  );
}
