import { Dices } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { EmptyPanel } from '@/components/empty-panel';
import { GuideLink } from '@/components/guide/guide-link';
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
  'Your text has been turned into digits and split into a key and cipher. You need both to get your original text back, so store them separately.\n\nChecksums are optional and help you catch copying mistakes. To calculate one by hand, add up the 3‑digit groups of the key or cipher and keep the last three digits of the total.';

const introduction = (
  <>
    <span className="hidden desktop:inline">Your key and cipher will appear here.</span>
    <span className="block desktop:mt-3">
      First time? See <GuideLink />.
      <span className="mt-3 block desktop:mt-0">
        Encrypting by hand? <KeyOnlyDialog guideLink={<GuideLink />} />.
      </span>
    </span>
  </>
);

export function EncryptScreen() {
  const encryption = useEncryption();
  const { plaintext, result, outdated, error, encrypt, clear } = encryption;
  const generator = usePasswordGenerator(encryption.useGeneratedPassword);
  const { confirmIf, confirmation, open, setOpen } = useConfirmation();
  const [clearCount, setClearCount] = useState(0);
  const pageHidden = useIsPageHidden();
  const hasResult = !!result;
  const resultsRef = useScrollIntoView<HTMLElement>(result);

  const requestEncrypt = () =>
    confirmIf(hasResult, {
      title: 'Make a new key and cipher?',
      description: 'The new ones will not work with the current ones. If you saved either one, save both again.',
      action: 'Replace',
      onConfirm: encrypt,
    });

  const requestGenerate = () =>
    confirmIf(hasResult || encryption.typedOrCopied, {
      title: 'Replace the text?',
      description: hasResult ? 'Your text, key and cipher will be removed.' : 'Your text will be removed.',
      action: 'Replace',
      onConfirm: () => {
        clear();
        generator.generate();
      },
    });

  const requestClear = () =>
    confirmIf(hasResult || !!plaintext, {
      title: 'Clear everything?',
      description: hasResult ? 'Your text, key and cipher will be removed.' : 'Your text will be removed.',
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
          value={plaintext}
          invalid={!!error}
          onChange={encryption.typePlaintext}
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
                <Dices />
                Random
              </InputGroupButton>
              <GeneratorSettings options={generator.options} onChange={generator.setOptions} />
            </>
          }
        />
        <FormActions submitLabel="Encrypt" onSubmit={requestEncrypt} onClear={requestClear}>
          <div className={result ? 'contents' : 'min-h-5 desktop:contents'}>
            <FieldError className="desktop:flex-1">{error || generator.error}</FieldError>
          </div>
        </FormActions>
        {!result && <p className="mt-3 text-center text-sm text-muted-foreground desktop:hidden">{introduction}</p>}
      </FieldGroup>
      {result ? (
        <section ref={resultsRef} className="grid scroll-mt-5 gap-3">
          <SectionHeading title="Results">
            <InfoButton label="results" text={resultsHelp} />
            <p role="status" className="ml-auto text-xs text-muted-foreground">
              {outdated ? 'Text changed' : ''}
            </p>
          </SectionHeading>
          <div className={`grid gap-5 ${outdated ? 'opacity-50' : ''} ${pageHidden ? 'invisible' : ''}`}>
            <ResultCard title="Key" digits={result.key} outdated={outdated} />
            <ResultCard title="Cipher" digits={result.cipher} outdated={outdated} />
          </div>
        </section>
      ) : (
        <EmptyPanel title="Results" text={introduction} />
      )}
      <ConfirmDialog confirmation={confirmation} open={open} onOpenChange={setOpen} />
    </div>
  );
}
