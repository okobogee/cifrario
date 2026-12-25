import { RefreshCw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { EmptyPanel } from '@/components/empty-panel';
import { GeneratorSettings } from '@/components/generator-settings';
import { InfoButton } from '@/components/info-button';
import { PlaintextField } from '@/components/plaintext-field';
import { ResultCard } from '@/components/result-card';
import { SectionHeading } from '@/components/section-heading';
import { Button } from '@/components/ui/button';
import { FieldError, FieldGroup } from '@/components/ui/field';
import { InputGroupButton } from '@/components/ui/input-group';
import { useConfirmation } from '@/hooks/use-confirmation';
import { useEncryption } from '@/hooks/use-encryption';
import { usePasswordGenerator } from '@/hooks/use-password-generator';
import { useScrollIntoView } from '@/hooks/use-scroll-into-view';

const resultsHelp =
  'Your Plaintext is split into a Cipher and a Key. You need both to get the Plaintext back, so store them in different places. Either one alone reveals only the length of the Plaintext.\n\nEach checksum is the last three digits of the sum of the 3‑digit groups in the Cipher or Key. Use it to check that you copied the digits correctly.';

export function EncryptScreen() {
  const encryption = useEncryption();
  const { password, result, outdated, error, encrypt, clear } = encryption;
  const generator = usePasswordGenerator(encryption.useGeneratedPassword);
  const { confirmIf, confirmation, open, setOpen } = useConfirmation();
  const [clearCount, setClearCount] = useState(0);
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
      <FieldGroup className="gap-3">
        <PlaintextField
          key={clearCount}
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
        <div className="flex gap-2">
          <Button size="lg" className="flex-1" onClick={requestEncrypt}>
            Encrypt
          </Button>
          <Button size="icon-lg" variant="outline" aria-label="Clear" onClick={requestClear}>
            <Trash2 />
          </Button>
        </div>
        <FieldError>{error || generator.error}</FieldError>
      </FieldGroup>
      {result ? (
        <section ref={resultsRef} className="grid gap-3">
          <SectionHeading title="Cipher and Key">
            <InfoButton label="results" text={resultsHelp} />
            <p role="status" className="ml-auto text-xs text-muted-foreground">
              {outdated ? 'Plaintext changed' : ''}
            </p>
          </SectionHeading>
          <div className="grid gap-5">
            <ResultCard title="Cipher" digits={result.cipher} outdated={outdated} />
            <ResultCard title="Key" digits={result.key} outdated={outdated} />
          </div>
        </section>
      ) : (
        <EmptyPanel title="Cipher and Key" text="Your Cipher and Key will appear here." />
      )}
      <ConfirmDialog confirmation={confirmation} open={open} onOpenChange={setOpen} />
    </div>
  );
}
