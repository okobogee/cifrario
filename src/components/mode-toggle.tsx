import { IconTooltip } from '@/components/icon-tooltip';
import { Button } from '@/components/ui/button';
import { useThemeSwitch } from '@/hooks/use-theme-switch';

export function ModeToggle() {
  const { label, Icon, toggleTheme } = useThemeSwitch();
  return (
    <IconTooltip label={label}>
      <Button variant="ghost" size="icon" aria-label={label} onClick={toggleTheme}>
        <Icon />
      </Button>
    </IconTooltip>
  );
}
