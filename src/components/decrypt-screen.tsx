import { DigitField } from "@/components/digit-field"
import { EmptyPanel } from "@/components/empty-panel"
import { InfoButton } from "@/components/info-button"
import { PlaintextField } from "@/components/plaintext-field"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { FieldDescription, FieldError, FieldGroup } from "@/components/ui/field"
import { useDecryption } from "@/hooks/use-decryption"

const fields = [
  { name: "cipher", label: "Cipher" },
  { name: "key", label: "Key" },
] as const

const decryptingHelp =
  "Paste the cipher and the key exactly as you saved them. Spaces and dashes are ignored. Both must have the same length. Checksums are optional, but they help catch typos."

export function DecryptScreen() {
  const { inputs, changeInput, password, error, decrypt } = useDecryption()
  return (
    <div className="grid items-start gap-8 min-[860px]:grid-cols-[400px_1fr] min-[860px]:gap-12">
      <FieldGroup className="gap-3">
        <SectionHeading title="Cipher and key">
          <InfoButton label="decrypting" text={decryptingHelp} />
          <FieldDescription id="checksumNote" className="ml-auto">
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
            onDigitsChange={(value) => changeInput(name, value)}
            onChecksumChange={(value) => changeInput(`${name}Checksum`, value)}
          />
        ))}
        <Button size="lg" onClick={decrypt}>
          Decrypt
        </Button>
        <FieldError>{error}</FieldError>
      </FieldGroup>
      {password ? (
        <PlaintextField value={password} />
      ) : (
        <EmptyPanel title="Plaintext" text="Your plaintext will appear here." />
      )}
    </div>
  )
}
