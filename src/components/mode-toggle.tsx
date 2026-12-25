import { Button } from '@/components/ui/button';
import { useThemeSwitch } from '@/hooks/use-theme-switch';

export function ModeToggle() {
  const { label, Icon, toggleTheme } = useThemeSwitch();
  return (
    <Button variant="ghost" size="icon" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon />
    </Button>
  );
}
