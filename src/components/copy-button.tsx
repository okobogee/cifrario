import { Check, Copy } from 'lucide-react';
import { IconTooltip } from '@/components/icon-tooltip';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useCopyFeedback } from '@/hooks/use-copy-feedback';

type Props = { value: string; label: string; disabled?: boolean; onCopy?: () => void };

export function CopyButton({ value, label, disabled, onCopy }: Props) {
  const { copied, failed, copy, dismiss } = useCopyFeedback();
  return (
    <Popover open={failed} onOpenChange={(open) => !open && dismiss()}>
      <IconTooltip label={`Copy ${label}`}>
        <PopoverTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label={`Copy ${label}`}
          disabled={disabled || !value}
          onClick={() => {
            copy(value);
            onCopy?.();
          }}
        >
          {copied ? <Check /> : <Copy />}
          <span className="sr-only" role="status">
            {copied ? 'Copied' : ''}
          </span>
        </PopoverTrigger>
      </IconTooltip>
      <PopoverContent className="w-56" role="alert">
        Could not copy. Select the text and copy it yourself.
      </PopoverContent>
    </Popover>
  );
}
