import type { SubmitEvent } from 'react';
import { KeyPlaceholder } from '@/components/key-placeholder';
import { ResultCard } from '@/components/result-card';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useIsPageHidden } from '@/hooks/use-is-page-hidden';
import type { useKeyGeneration } from '@/hooks/use-key-generation';
import { useScrollIntoView } from '@/hooks/use-scroll-into-view';
import { submitOnShortcut } from '@/lib/submit-on-shortcut';

export function KeyForm({ generation }: { generation: ReturnType<typeof useKeyGeneration> }) {
  const { characters, changeCharacters, key, error, validate, generate } = generation;
  const pageHidden = useIsPageHidden();
  const resultRef = useScrollIntoView(key);

  function requestKey() {
    if (validate()) generate();
  }

  function submit(event: SubmitEvent) {
    event.preventDefault();
    requestKey();
  }

  return (
    <div className="grid gap-4">
      <form noValidate onSubmit={submit} onKeyDown={submitOnShortcut(requestKey)}>
        <Field data-invalid={!!error} className="data-[invalid=true]:text-foreground">
          <FieldLabel htmlFor="keyCharacters">Number of characters to encrypt</FieldLabel>
          <div className="flex gap-2">
            <Input
              id="keyCharacters"
              inputMode="numeric"
              autoComplete="off"
              className="h-9 w-24 font-mono"
              value={characters}
              aria-invalid={!!error}
              onChange={(event) => changeCharacters(event.target.value)}
            />
            <Button type="submit">Generate key</Button>
          </div>
          <FieldError>{error}</FieldError>
        </Field>
      </form>
      {key ? (
        <div ref={resultRef} className={pageHidden ? 'invisible' : ''}>
          <ResultCard
            title="Key"
            digits={key}
            outdated={false}
            className="bg-muted dark:bg-background/30"
            maxHeightClass="max-h-[5.5lh]"
          />
        </div>
      ) : (
        <KeyPlaceholder />
      )}
    </div>
  );
}
