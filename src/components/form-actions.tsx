import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { useIsDesktop } from '@/hooks/use-is-desktop';

type FormActionsProps = {
  submitLabel: string;
  onSubmit: () => void;
  onClear: () => void;
  children: ReactNode;
};

export function FormActions({ submitLabel, onSubmit, onClear, children }: FormActionsProps) {
  const isDesktop = useIsDesktop();

  return (
    // The error message goes below the buttons, or to their left on desktop.
    <div className="flex flex-col gap-3 desktop:flex-row-reverse desktop:items-start">
      <div className="flex justify-end gap-2">
        <Button
          size="lg"
          variant={isDesktop ? 'ghost' : 'outline'}
          className="px-5 desktop:text-muted-foreground"
          onClick={onClear}
        >
          Clear
        </Button>
        <Button size="lg" className="flex-1 px-8 desktop:flex-none" onClick={onSubmit}>
          {submitLabel}
        </Button>
      </div>
      {children}
    </div>
  );
}
