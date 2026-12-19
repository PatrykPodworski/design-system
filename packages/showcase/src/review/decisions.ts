import type { Decision } from "./use-verdicts"

export const DECISIONS: { value: Decision; label: string }[] = [
  { value: "keep", label: "Keep" },
  { value: "rework", label: "Rework" },
  { value: "drop", label: "Drop" },
]

export const DECISION_TONES = {
  keep: "success",
  rework: "warning",
  drop: "destructive",
} as const
