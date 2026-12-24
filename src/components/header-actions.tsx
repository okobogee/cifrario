import { Download } from "lucide-react"
import { siGithub } from "simple-icons"
import { GuideSheet } from "@/components/guide/guide-sheet"
import { ModeToggle } from "@/components/mode-toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const linkClass = buttonVariants({ variant: "ghost", size: "icon" })
const isOfflineCopy = window.location.protocol === "file:"

function DownloadAction() {
  if (!import.meta.env.PROD) {
    return (
      <Button variant="ghost" size="icon" disabled aria-label="Download works in the built app">
        <Download />
      </Button>
    )
  }
  return (
    <a
      className={linkClass}
      href={window.location.pathname}
      download="cifrario-text.html"
      aria-label="Download for offline use"
      title="Download for offline use"
    >
      <Download />
    </a>
  )
}

export function HeaderActions() {
  return (
    <div className="col-span-2 row-start-3 mt-3 flex justify-center gap-1 print:hidden min-[860px]:col-span-1 min-[860px]:col-start-3 min-[860px]:row-span-2 min-[860px]:row-start-1 min-[860px]:mt-0">
      <Separator orientation="vertical" className="mr-3 hidden min-[860px]:block" />
      <GuideSheet />
      {!isOfflineCopy && <DownloadAction />}
      <a
        className={linkClass}
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
          <path d={siGithub.path} />
        </svg>
      </a>
      <ModeToggle />
    </div>
  )
}
