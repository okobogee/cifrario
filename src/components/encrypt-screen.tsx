import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { EmptyPanel } from '@/components/empty-panel';
import { GeneratorSettings } from '@/components/generator-settings';
import { FormActions } from '@/components/form-actions';
import { InfoButton } from '@/components/info-button';
import { KeyOnlyDialog } from '@/components/key-only-dialog';
import { PlaintextField } from '@/components/plaintext-field';
import { ResultCard } from '@/components/result-card';
import { SectionHeading } from '@/components/section-heading';
import { FieldError, FieldGroup } from '@/components/ui/field';
import { InputGroupButton } from '@/components/ui/input-group';
import { useConfirmation } from '@/hooks/use-confirmation';
import { useEncryption } from '@/hooks/use-encryption';
import { usePasswordGenerator } from '@/hooks/use-password-generator';
import { useIsPageHidden } from '@/hooks/use-is-page-hidden';
import { useScrollIntoView } from '@/hooks/use-scroll-into-view';
import { submitOnShortcut } from '@/lib/submit-on-shortcut';

const resultsHelp =
  'Your Plaintext is split into a Cipher and a Key. You need both to get the Plaintext back, so store them in different places. Either one alone reveals only the length of the Plaintext.\n\nEach checksum is the last three digits of the sum of the 3‑digit groups in the Cipher or Key. Use it to check that you copied the digits correctly.';

export function EncryptScreen() {
  const encryption = useEncryption();
  const { password, result, outdated, error, encrypt, clear } = encryption;
  const generator = usePasswordGenerator(encryption.useGeneratedPassword);
  const { confirmIf, confirmation, open, setOpen } = useConfirmation();
  const [clearCount, setClearCount] = useState(0);
  const pageHidden = useIsPageHidden();
  const hasResult = !!result;
  const resultsRef = useScrollIntoView<HTMLElement>(result);

  const requestEncrypt = () =>
    confirmIf(hasResult, {
      title: 'Make a new Cipher and Key?',
      description: "The new ones won't work with the current ones. If you saved either one, save both again.",
      action: 'Replace',
      onConfirm: encrypt,
    });

  const requestGenerate = () =>
    confirmIf(hasResult || encryption.typedOrCopied, {
      title: 'Replace the Plaintext?',
      description: hasResult ? 'Your Plaintext, Cipher and Key will be removed.' : 'Your Plaintext will be removed.',
      action: 'Replace',
      onConfirm: () => {
        clear();
        generator.generate();
      },
    });

  const requestClear = () =>
    confirmIf(hasResult || !!password, {
      title: 'Clear everything?',
      description: hasResult ? 'Your Plaintext, Cipher and Key will be removed.' : 'Your Plaintext will be removed.',
      action: 'Clear',
      onConfirm: () => {
        clear();
        setClearCount(clearCount + 1);
      },
    });

  return (
    <div className="grid items-start gap-8 desktop:grid-cols-2">
      <FieldGroup className="gap-3" onKeyDown={submitOnShortcut(requestEncrypt)}>
        <PlaintextField
          key={clearCount}
          labelAction={<KeyOnlyDialog />}
          value={password}
          invalid={!!error}
          onChange={encryption.typePassword}
          onCopy={encryption.markCopied}
          actions={
            <>
              <InputGroupButton
                variant="secondary"
                size="sm"
                className="border-border bg-background dark:border-transparent dark:bg-secondary"
                disabled={!!generator.error}
                onClick={requestGenerate}
              >
                <RefreshCw /> Generate
              </InputGroupButton>
              <GeneratorSettings options={generator.options} onChange={generator.setOptions} />
            </>
          }
        />
        <FormActions submitLabel="Encrypt" onSubmit={requestEncrypt} onClear={requestClear}>
          <FieldError className="desktop:flex-1">{error || generator.error}</FieldError>
        </FormActions>
      </FieldGroup>
      {result ? (
        <section ref={resultsRef} className="grid gap-3">
          <SectionHeading title="Cipher and Key">
            <InfoButton label="results" text={resultsHelp} />
            <p role="status" className="ml-auto text-xs text-muted-foreground">
              {outdated ? 'Plaintext changed' : ''}
            </p>
          </SectionHeading>
          <div className={`zigzag-pair grid gap-5 ${outdated ? 'opacity-50' : ''} ${pageHidden ? 'invisible' : ''}`}>
            <ResultCard className="zigzag-bottom" title="Cipher" digits={result.cipher} outdated={outdated} />
            <ResultCard className="zigzag-top" title="Key" digits={result.key} outdated={outdated} />
          </div>
        </section>
      ) : (
        <EmptyPanel title="Cipher and Key" text="Your Cipher and Key will appear here." />
      )}
      <ConfirmDialog confirmation={confirmation} open={open} onOpenChange={setOpen} />
    </div>
  );
}
