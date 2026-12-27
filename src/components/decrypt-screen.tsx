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
  { name: 'key', label: 'Key' },
  { name: 'cipher', label: 'Cipher' },
] as const;

const decryptingHelp =
  'Enter the key and the cipher exactly as you saved them.\n\nChecksums help you catch copying mistakes.';

export function DecryptScreen() {
  const { inputs, changeInput, plaintext, checkNote, error, decrypt, clear } = useDecryption();
  const pageHidden = useIsPageHidden();
  const resultRef = useScrollIntoView(plaintext);
  const errorRef = useScrollIntoView(error, 'nearest');

  return (
    <div className="grid items-start gap-8 desktop:grid-cols-2">
      <FieldGroup className="gap-3" onKeyDown={submitOnShortcut(decrypt)}>
        <SectionHeading title="Key and cipher">
          <InfoButton label="decrypting" text={decryptingHelp} />
        </SectionHeading>
        <div className={`grid gap-5 ${pageHidden ? 'invisible' : ''}`}>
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
        </div>
        <FormActions submitLabel="Decrypt" onSubmit={decrypt} onClear={clear}>
          <FieldError ref={errorRef} className="scroll-mb-6 desktop:flex-1">
            {error?.message}
          </FieldError>
        </FormActions>
      </FieldGroup>
      {plaintext ? (
        <div ref={resultRef} className="grid scroll-mt-5 gap-2">
          <PlaintextField value={plaintext} />
          <FieldDescription role="status" className="text-xs">
            {checkNote}
          </FieldDescription>
        </div>
      ) : (
        <EmptyPanel title="Text" text="Your text will appear here." />
      )}
    </div>
  );
}
