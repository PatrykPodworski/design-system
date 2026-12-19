"use client"

import { Textarea } from "@workspace/ui/components/textarea"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group"
import { Text } from "@workspace/ui/components/typography"

import { DECISIONS } from "./decisions"
import { useVerdicts, type Decision } from "./use-verdicts"

type DecisionBarProps = {
  entryId: string
  title: string
}

/** The reviewer's decision for one entry. It stays at the top of the window. */
export function DecisionBar({ entryId, title }: DecisionBarProps) {
  const { verdicts, setVerdict } = useVerdicts()
  const verdict = verdicts[entryId]

  return (
    <section
      aria-label={`Decision for ${title}`}
      className="inset-bs-4 sticky z-20 flex w-full max-w-3xl flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl glass-floating px-4 py-3 print:hidden"
    >
      <Text variant="small" className="font-semibold">
        Decision
      </Text>
      <ToggleGroup
        aria-label={`Decision for ${title}`}
        variant="outline"
        size="sm"
        value={verdict?.decision ? [verdict.decision] : []}
        onValueChange={([value]) =>
          setVerdict(entryId, { decision: value as Decision | undefined })
        }
      >
        {DECISIONS.map(({ value, label }) => (
          <ToggleGroupItem key={value} value={value}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Textarea
        aria-label={`Remarks for ${title}`}
        placeholder="Remarks: what to change, or why"
        className="min-h-9 flex-1 basis-64 py-2"
        value={verdict?.remarks ?? ""}
        onChange={(event) =>
          setVerdict(entryId, { remarks: event.target.value })
        }
      />
    </section>
  )
}
