import { Trash2 } from "lucide-react"
import { DigitField } from "@/components/digit-field"
import { EmptyPanel } from "@/components/empty-panel"
import { InfoButton } from "@/components/info-button"
import { PlaintextField } from "@/components/plaintext-field"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { FieldDescription, FieldError, FieldGroup } from "@/components/ui/field"
import { useDecryption } from "@/hooks/use-decryption"
import { useScrollIntoView } from "@/hooks/use-scroll-into-view"

const fields = [
  { name: "cipher", label: "Cipher" },
  { name: "key", label: "Key" },
] as const

const decryptingHelp =
  "Enter the Cipher and the Key exactly as you saved them. Spaces and dashes between digits are ignored. Both must have the same length. Checksums are optional, but they help catch typos."

export function DecryptScreen() {
  const { inputs, changeInput, password, error, decrypt, clear } = useDecryption()
  const resultRef = useScrollIntoView(password)
  const errorRef = useScrollIntoView(error)

  return (
    <div className="grid items-start gap-8 min-[860px]:grid-cols-[minmax(0,512fr)_minmax(0,400fr)] min-[860px]:gap-12">
      <FieldGroup className="gap-3">
        <SectionHeading title="Cipher and Key">
          <InfoButton label="decrypting" text={decryptingHelp} />
          <FieldDescription id="checksumNote" className="ml-auto self-end text-xs">
            Checksums are optional
          </FieldDescription>
        </SectionHeading>
        {fields.map(({ name, label }) => (
          <DigitField
            key={name}
            name={name}
            title={label}
            digits={inputs[name]}
            checksum={inputs[`${name}Checksum`]}
            invalid={!!error?.fields.includes(name)}
            onDigitsChange={(value) => changeInput(name, value)}
            onChecksumChange={(value) => changeInput(`${name}Checksum`, value)}
          />
        ))}
        <div className="flex gap-2">
          <Button size="lg" className="flex-1" onClick={decrypt}>
            Decrypt
          </Button>
          <Button
            size="icon-lg"
            variant="outline"
            aria-label="Clear"
            onClick={clear}
          >
            <Trash2 />
          </Button>
        </div>
        <FieldError ref={errorRef} className="scroll-mb-6">{error?.message}</FieldError>
      </FieldGroup>
      {password ? (
        <div ref={resultRef}>
          <PlaintextField value={password} />
        </div>
      ) : (
        <EmptyPanel title="Plaintext" text="Your Plaintext will appear here." />
      )}
    </div>
  )
}
