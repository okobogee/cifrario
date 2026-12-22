import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTrigger,
} from "@/components/ui/popover"

export function InfoButton({ label, text }: { label: string; text: string }) {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon-sm" aria-label={`About ${label}`} />}
      >
        <Info />
      </PopoverTrigger>
      <PopoverContent>
        <PopoverDescription className="whitespace-pre-line">{text}</PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}
