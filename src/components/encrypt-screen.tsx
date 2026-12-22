import { RefreshCw } from "lucide-react"
import { EmptyPanel } from "@/components/empty-panel"
import { GeneratorSettings } from "@/components/generator-settings"
import { InfoButton } from "@/components/info-button"
import { PlaintextField } from "@/components/plaintext-field"
import { ResultCard } from "@/components/result-card"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { FieldError, FieldGroup } from "@/components/ui/field"
import { InputGroupButton } from "@/components/ui/input-group"
import { useEncryption } from "@/hooks/use-encryption"
import { usePasswordGenerator } from "@/hooks/use-password-generator"

const resultsHelp =
  "Your plaintext (P) is split into a cipher (C) and a key (K). You need both to get P back, so store them in different places. Either one alone reveals only the length of P.\n\nEach checksum is the last three digits of the sum of the 3‑digit groups in C or K. Use it to check that you copied the digits correctly."

export function EncryptScreen() {
  const { password, changePassword, result, error, encrypt } = useEncryption()
  const generator = usePasswordGenerator(changePassword)
  return (
    <div className="grid items-start gap-8 min-[860px]:grid-cols-[400px_1fr] min-[860px]:gap-12">
      <FieldGroup className="gap-3">
        <PlaintextField
          value={password}
          onChange={changePassword}
          actions={
            <>
              <InputGroupButton
                variant="secondary"
                size="sm"
                disabled={!!generator.error}
                onClick={generator.generate}
              >
                <RefreshCw /> Generate
              </InputGroupButton>
              <GeneratorSettings options={generator.options} onChange={generator.setOptions} />
            </>
          }
        />
        <Button size="lg" onClick={encrypt}>
          Encrypt
        </Button>
        <FieldError>{error || generator.error}</FieldError>
      </FieldGroup>
      {result ? (
        <section className="grid gap-3">
          <SectionHeading title="Results">
            <InfoButton label="results" text={resultsHelp} />
          </SectionHeading>
          <ResultCard title="Cipher" digits={result.cipher} />
          <ResultCard title="Key" digits={result.key} />
        </section>
      ) : (
        <EmptyPanel title="Results" text="Your cipher and key will appear here." />
      )}
    </div>
  )
}
