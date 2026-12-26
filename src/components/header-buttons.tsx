import { CircleQuestionMark, Download, HandHeart } from 'lucide-react';
import { GithubIcon } from '@/components/github-icon';
import { IconTooltip } from '@/components/icon-tooltip';
import { ModeToggle } from '@/components/mode-toggle';
import { Button, buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { downloadLink, githubUrl, isOfflineCopy } from '@/lib/header-links';

const linkClass = buttonVariants({ variant: 'ghost', size: 'icon' });

function DownloadButton() {
  if (!import.meta.env.PROD) {
    return (
      <Button variant="ghost" size="icon" disabled aria-label="Download works in the built app">
        <Download />
      </Button>
    );
  }
  return (
    <IconTooltip label="Download for offline use">
      <a className={linkClass} {...downloadLink} aria-label="Download for offline use">
        <Download />
      </a>
    </IconTooltip>
  );
}

type Props = { onOpenGuide: () => void; onOpenDonate: () => void };

export function HeaderButtons({ onOpenGuide, onOpenDonate }: Props) {
  return (
    <>
      <Separator orientation="vertical" className="mr-3" />
      <IconTooltip label="How it works">
        <Button variant="ghost" size="icon" aria-label="How it works" onClick={onOpenGuide}>
          <CircleQuestionMark />
        </Button>
      </IconTooltip>
      {!isOfflineCopy && <DownloadButton />}
      <IconTooltip label="GitHub">
        <a className={linkClass} href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GithubIcon />
        </a>
      </IconTooltip>
      <IconTooltip label="Donate">
        <Button variant="ghost" size="icon" aria-label="Donate" onClick={onOpenDonate}>
          <HandHeart />
        </Button>
      </IconTooltip>
      <ModeToggle />
    </>
  );
}
