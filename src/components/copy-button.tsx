import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCopyFeedback } from "@/hooks/use-copy-feedback"

export function CopyButton({ value, label }: { value: string; label: string }) {
  const { copied, copy } = useCopyFeedback()
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Copy ${label}`}
      disabled={!value}
      onClick={() => copy(value)}
    >
      {copied ? <Check /> : <Copy />}
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </Button>
  )
}
