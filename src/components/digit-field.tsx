import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group"

type Props = {
  name: string
  title: string
  digits: string
  checksum: string
  onDigitsChange: (value: string) => void
  onChecksumChange: (value: string) => void
}

export function DigitField({
  name,
  title,
  digits,
  checksum,
  onDigitsChange,
  onChecksumChange,
}: Props) {
  return (
    <Field>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <FieldLabel htmlFor={name} className="w-full text-foreground">
            {title}
          </FieldLabel>
        </InputGroupAddon>
        <InputGroupTextarea
          id={name}
          className="font-mono"
          placeholder="Enter the digits"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          value={digits}
          onChange={(event) => onDigitsChange(event.target.value)}
        />
        <InputGroupAddon align="block-end" className="border-t">
          <FieldLabel htmlFor={`${name}Checksum`}>Checksum</FieldLabel>
          <InputGroupInput
            id={`${name}Checksum`}
            aria-label={`${title} checksum`}
            aria-describedby="checksumNote"
            className="h-6 w-[3ch] flex-none rounded-none border-b border-input px-0 font-mono text-foreground focus-visible:border-ring"
            inputMode="numeric"
            autoComplete="off"
            value={checksum}
            onChange={(event) =>
              onChecksumChange(event.target.value.replace(/\D/g, "").slice(0, 3))
            }
          />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}
