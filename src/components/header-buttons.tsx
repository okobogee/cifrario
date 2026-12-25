import { CircleQuestionMark, Download, Heart } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"
import { ModeToggle } from "@/components/mode-toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { downloadLink, githubUrl, isOfflineCopy } from "@/lib/header-links"

const linkClass = buttonVariants({ variant: "ghost", size: "icon" })

function DownloadButton() {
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
      {...downloadLink}
      aria-label="Download for offline use"
      title="Download for offline use"
    >
      <Download />
    </a>
  )
}

type Props = { onOpenGuide: () => void; onOpenDonate: () => void }

export function HeaderButtons({ onOpenGuide, onOpenDonate }: Props) {
  return (
    <>
      <Separator orientation="vertical" className="mr-3" />
      <Button
        variant="ghost"
        size="icon"
        aria-label="How it works"
        title="How it works"
        onClick={onOpenGuide}
      >
        <CircleQuestionMark />
      </Button>
      {!isOfflineCopy && <DownloadButton />}
      <a
        className={linkClass}
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <GithubIcon />
      </a>
      <Button variant="ghost" size="icon" aria-label="Donate" title="Donate" onClick={onOpenDonate}>
        <Heart />
      </Button>
      <ModeToggle />
    </>
  )
}
