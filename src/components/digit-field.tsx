import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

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
    <FieldGroup className="gap-3">
      <Field>
        <FieldLabel htmlFor={name}>{title}</FieldLabel>
        <Textarea
          id={name}
          className="min-h-20 font-mono"
          placeholder="Paste or type the digits"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          value={digits}
          onChange={(event) => onDigitsChange(event.target.value)}
        />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor={`${name}Checksum`}>{title} checksum</FieldLabel>
        <Input
          id={`${name}Checksum`}
          aria-describedby="checksumNote"
          className="w-20 font-mono"
          inputMode="numeric"
          autoComplete="off"
          value={checksum}
          onChange={(event) => onChecksumChange(event.target.value.replace(/\D/g, "").slice(0, 3))}
        />
      </Field>
    </FieldGroup>
  )
}
