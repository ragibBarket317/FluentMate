import { cn } from "@/lib/cn";

type StatusMessageProps = {
  status: { kind: "success" | "error"; text: string } | null;
};

export function StatusMessage({ status }: StatusMessageProps) {
  if (!status) {
    return null;
  }
  return (
    <p role={status.kind === "error" ? "alert" : "status"} className={cn("text-sm", status.kind === "error" ? "text-destructive" : "text-success")}>
      {status.text}
    </p>
  );
}
