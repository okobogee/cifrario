import { Field, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from '@/components/ui/input-group';

type Props = {
  name: string;
  title: string;
  digits: string;
  checksum: string;
  invalid: boolean;
  onDigitsChange: (value: string) => void;
  onChecksumChange: (value: string) => void;
};

export function DigitField({ name, title, digits, checksum, invalid, onDigitsChange, onChecksumChange }: Props) {
  return (
    <Field data-invalid={invalid}>
      <InputGroup>
        <InputGroupAddon align="block-start" className="px-3.75 pt-3.75 pb-6.5">
          <FieldLabel
            htmlFor={name}
            className="w-full leading-5 text-foreground group-data-[invalid=true]/field:text-destructive"
          >
            {title}
          </FieldLabel>
        </InputGroupAddon>
        <InputGroupTextarea
          id={name}
          // The word spacing makes a typed space as wide as the one between groups in the result cards.
          className="min-h-15.5 px-3.75 pt-0 pb-3.5 font-mono leading-7 [word-spacing:calc(1rem-1ch)] placeholder:[word-spacing:normal] md:leading-6"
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
            className="relative top-px h-6 w-[3ch] flex-none rounded-none border-b border-input px-0 font-mono font-normal text-foreground focus-visible:border-ring"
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
