import { FileText } from "lucide-react"
import { useRef } from "react"
import { GuideContent } from "@/components/guide/guide-content"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const columnClass = "mx-auto w-full max-w-[440px] min-[860px]:max-w-[1024px] print:max-w-none"
const gutterClass = "[scrollbar-gutter:stable_both-edges] print:overflow-visible print:[scrollbar-gutter:auto]"

export function GuideSheet() {
  const scrollRef = useRef<HTMLDivElement>(null)
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="How it works" title="How it works" />
        }
      >
        <FileText />
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="gap-0 [&>button]:right-3 data-[side=bottom]:h-dvh data-[side=bottom]:border-0 print:static print:h-auto print:shadow-none"
        initialFocus={scrollRef}
      >
        <div className="shrink-0 border-b print:border-b-0">
          <SheetHeader className={`${columnClass} px-5 py-4.5 min-[860px]:px-8 print:px-0`}>
            <SheetTitle className="text-xl font-semibold">
              <span className="hidden print:inline">Cifrario Text · </span>How it works
            </SheetTitle>
          </SheetHeader>
        </div>
        <div
          ref={scrollRef}
          tabIndex={-1}
          className={`min-h-0 flex-1 overflow-y-auto outline-none print:p-px ${gutterClass}`}
        >
          <div className={`${columnClass} flex flex-col gap-6 px-5 py-6 min-[860px]:px-8 print:px-0`}>
            <SheetDescription>
              You need both the cipher and the key to get your text back. Pen and paper is enough.
            </SheetDescription>
            <GuideContent />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
