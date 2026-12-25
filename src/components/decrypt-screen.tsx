import { DigitField } from '@/components/digit-field';
import { EmptyPanel } from '@/components/empty-panel';
import { FormActions } from '@/components/form-actions';
import { InfoButton } from '@/components/info-button';
import { PlaintextField } from '@/components/plaintext-field';
import { SectionHeading } from '@/components/section-heading';
import { FieldDescription, FieldError, FieldGroup } from '@/components/ui/field';
import { useDecryption } from '@/hooks/use-decryption';
import { useIsPageHidden } from '@/hooks/use-is-page-hidden';
import { useScrollIntoView } from '@/hooks/use-scroll-into-view';
import { submitOnShortcut } from '@/lib/submit-on-shortcut';

const fields = [
  { name: 'cipher', label: 'Cipher', edge: 'zigzag-bottom' },
  { name: 'key', label: 'Key', edge: 'zigzag-top' },
] as const;

const decryptingHelp =
  'Enter the Cipher and the Key exactly as you saved them. Spaces and dashes between digits are ignored. Both must have the same length. Checksums are optional, but they help catch typos.';

export function DecryptScreen() {
  const { inputs, changeInput, password, checkNote, error, decrypt, clear } = useDecryption();
  const pageHidden = useIsPageHidden();
  const resultRef = useScrollIntoView(password);
  const errorRef = useScrollIntoView(error);

  return (
    <div className="grid items-start gap-8 desktop:grid-cols-2">
      <FieldGroup className="gap-3" onKeyDown={submitOnShortcut(decrypt)}>
        <SectionHeading title="Cipher and Key">
          <InfoButton label="decrypting" text={decryptingHelp} />
          <FieldDescription id="checksumNote" className="ml-auto self-end text-xs">
            Checksums are optional
          </FieldDescription>
        </SectionHeading>
        <div className={`zigzag-pair grid gap-5 ${pageHidden ? 'invisible' : ''}`}>
          {fields.map(({ name, label, edge }) => (
            <DigitField
              key={name}
              name={name}
              title={label}
              className={edge}
              digits={inputs[name]}
              checksum={inputs[`${name}Checksum`]}
              invalid={!!error?.fields.includes(name)}
              onDigitsChange={(value) => changeInput(name, value)}
              onChecksumChange={(value) => changeInput(`${name}Checksum`, value)}
            />
          ))}
        </div>
        <FormActions submitLabel="Decrypt" onSubmit={decrypt} onClear={clear}>
          <FieldError ref={errorRef} className="scroll-mb-6 desktop:flex-1">
            {error?.message}
          </FieldError>
        </FormActions>
      </FieldGroup>
      {password ? (
        <div ref={resultRef} className="grid gap-2">
          <PlaintextField value={password} />
          <FieldDescription role="status" className="text-xs">
            {checkNote}
          </FieldDescription>
        </div>
      ) : (
        <EmptyPanel title="Plaintext" text="Your Plaintext will appear here." />
      )}
    </div>
  );
}
