import { CircleQuestionMark, Download, HandHeart, Menu } from 'lucide-react';
import type { Ref } from 'react';
import { GithubIcon } from '@/components/github-icon';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useThemeSwitch } from '@/hooks/use-theme-switch';
import { downloadLink, githubUrl, isOfflineCopy } from '@/lib/header-links';

const itemClass = 'py-2.5';

type Props = {
  buttonRef: Ref<HTMLButtonElement>;
  onOpenGuide: () => void;
  onOpenDonate: () => void;
};

export function HeaderMenu({ buttonRef, onOpenGuide, onOpenDonate }: Props) {
  const { label, Icon, toggleTheme } = useThemeSwitch();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        ref={buttonRef}
        render={<Button variant="ghost" size="icon" className="-mr-3.75 size-11" aria-label="Menu" />}
      >
        <Menu className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto">
        <DropdownMenuItem className={itemClass} onClick={onOpenGuide}>
          <CircleQuestionMark /> How it works
        </DropdownMenuItem>
        {!isOfflineCopy && (
          <DropdownMenuItem
            className={itemClass}
            disabled={!import.meta.env.PROD}
            render={import.meta.env.PROD ? <a {...downloadLink} /> : undefined}
          >
            <Download /> Download for offline use
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className={itemClass} render={<a href={githubUrl} target="_blank" rel="noreferrer" />}>
          <GithubIcon /> GitHub
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} onClick={onOpenDonate}>
          <HandHeart /> Donate
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} onClick={toggleTheme}>
          <Icon /> {label}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
