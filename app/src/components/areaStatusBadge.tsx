import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { AreaStatus } from "@/components/sampleData"

export const areaStatusStyles: Record<AreaStatus, { label: string; badge: string; dot: string; border: string }> = {
  good: {
    label: "Godt",
    badge: "border-status-good/30 bg-status-good/10 text-status-good",
    dot: "bg-status-good",
    border: "border-l-status-good",
  },
  attention: {
    label: "Opmærksomhed",
    badge: "border-status-attention/30 bg-status-attention/10 text-status-attention",
    dot: "bg-status-attention",
    border: "border-l-status-attention",
  },
  concern: {
    label: "Bekymring",
    badge: "border-status-concern/30 bg-status-concern/10 text-status-concern",
    dot: "bg-status-concern",
    border: "border-l-status-concern",
  },
  unchecked: {
    label: "Ikke tjekket",
    badge: "border-border bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/50",
    border: "border-l-border",
  },
}

export const areaCheckInOptions: Array<{ status: Exclude<AreaStatus, "unchecked">; label: string; description: string }> = [
  { status: "good", label: "Godt", description: "Området og dyrene ser fine ud" },
  { status: "attention", label: "Kræver opmærksomhed", description: "Noget bør følges op på" },
  { status: "concern", label: "Bekymring", description: "Noget kræver hurtig handling" },
]

export function AreaStatusBadge({ status, className }: { status: AreaStatus; className?: string }) {
  const styles = areaStatusStyles[status]

  return (
    <Badge className={cn("gap-1.5 font-medium", styles.badge, className)} variant="outline">
      <span aria-hidden="true" className={cn("size-2 rounded-full", styles.dot)} />
      {styles.label}
    </Badge>
  )
}
