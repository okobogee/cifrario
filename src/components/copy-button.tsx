import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useCopyFeedback } from '@/hooks/use-copy-feedback';

export function CopyButton({ value, label }: { value: string; label: string }) {
  const { copied, failed, copy, dismiss } = useCopyFeedback();
  return (
    <Popover open={failed} onOpenChange={(open) => !open && dismiss()}>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon-sm" />}
        aria-label={`Copy ${label}`}
        disabled={!value}
        onClick={() => copy(value)}
      >
        {copied ? <Check /> : <Copy />}
        <span className="sr-only" role="status">
          {copied ? 'Copied' : ''}
        </span>
      </PopoverTrigger>
      <PopoverContent className="w-56" role="alert">
        Couldn't copy. Select the text and copy it yourself.
      </PopoverContent>
    </Popover>
  );
}
