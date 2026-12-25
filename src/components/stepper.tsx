import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  disabled: boolean;
  onChange: (value: number) => void;
};

export function Stepper({ id, label, value, min, max, disabled, onChange }: Props) {
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Decrease ${label.toLowerCase()}`}
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus />
      </Button>
      <output
        id={id}
        className="w-6 text-center font-mono data-disabled:opacity-50"
        data-disabled={disabled || undefined}
      >
        {value}
      </output>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Increase ${label.toLowerCase()}`}
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
