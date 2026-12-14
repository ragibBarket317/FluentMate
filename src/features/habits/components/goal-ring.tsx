type GoalRingProps = {
  value: number;
  max: number;
};

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function GoalRing({ value, max }: GoalRingProps) {
  const progress = max === 0 ? 0 : Math.min(1, value / max);
  return (
    <svg viewBox="0 0 120 120" className="size-32 -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r={RADIUS} fill="none" strokeWidth="12" className="stroke-muted" />
      <circle
        cx="60"
        cy="60"
        r={RADIUS}
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        className="stroke-success transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none"
      />
    </svg>
  );
}
