import { Field, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from '@/components/ui/input-group';

type Props = {
  name: string;
  title: string;
  digits: string;
  checksum: string;
  invalid: boolean;
  className: string;
  onDigitsChange: (value: string) => void;
  onChecksumChange: (value: string) => void;
};

export function DigitField({
  name,
  title,
  digits,
  checksum,
  invalid,
  className,
  onDigitsChange,
  onChecksumChange,
}: Props) {
  const digitCount = digits.replace(/\D/g, '').length;

  return (
    // Only the borders turn red: the typed digits stay readable.
    <Field data-invalid={invalid} className="data-[invalid=true]:text-foreground">
      <InputGroup className={className}>
        {/* Replaces the addon's own click handler, which would focus the checksum input. */}
        <InputGroupAddon
          align="block-start"
          className="px-3.75 pt-3.75 pb-6.5"
          onClick={(event) => event.currentTarget.parentElement?.querySelector('textarea')?.focus()}
        >
          <FieldLabel htmlFor={name} className="flex-1 leading-5 text-foreground">
            {title}
          </FieldLabel>
          {invalid && digitCount > 0 && (
            <span className="text-xs font-normal whitespace-nowrap">
              {digitCount} {digitCount === 1 ? 'digit' : 'digits'}
            </span>
          )}
        </InputGroupAddon>
        <InputGroupTextarea
          id={name}
          // The word spacing makes a typed space as wide as the one between groups in the result cards.
          className={`${digits ? 'row-stripes' : ''} max-h-[calc(10lh+0.875rem)] min-h-15.5 px-3.75 pt-0 pb-3.5 font-mono leading-7 [--stripes-end:--spacing(3.5)] [word-spacing:calc(1rem-1ch)] placeholder:[word-spacing:normal] md:leading-6`}
          placeholder="Enter the digits"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          value={digits}
          aria-invalid={invalid}
          onChange={(event) => onDigitsChange(event.target.value)}
        />
        <InputGroupAddon align="block-end" className="gap-3 border-t px-3.75 pb-4.75 [.border-t]:pt-5">
          <FieldLabel htmlFor={`${name}Checksum`} className="leading-5">
            Checksum
          </FieldLabel>
          <InputGroupInput
            id={`${name}Checksum`}
            aria-label={`${title} checksum`}
            aria-describedby="checksumNote"
            className="relative top-px h-6 w-[3ch] flex-none rounded-none border-b border-muted-foreground/50 px-0 font-mono font-normal text-foreground focus-visible:border-ring"
            inputMode="numeric"
            autoComplete="off"
            value={checksum}
            onChange={(event) => onChecksumChange(event.target.value.replace(/\D/g, '').slice(0, 3))}
          />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
