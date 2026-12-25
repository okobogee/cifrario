import { Eye, EyeOff } from 'lucide-react';
import { useCallback, useId, useState, type ReactNode } from 'react';
import { CopyButton } from '@/components/copy-button';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from '@/components/ui/input-group';
import { usePageHidden } from '@/hooks/use-page-hidden';
import { replaceSmartPunctuation } from '@/lib/pad/replace-smart-punctuation';
import { cn } from '@/lib/utils';

type Props = {
  value: string;
  invalid?: boolean;
  onChange?: (value: string) => void;
  onCopy?: () => void;
  actions?: ReactNode;
};

export function PlaintextField({ value, invalid, onChange, onCopy, actions }: Props) {
  const [visible, setVisible] = useState(false);
  const [replacedValue, setReplacedValue] = useState('');
  const id = useId();
  usePageHidden(useCallback(() => setVisible(false), []));

  function changeValue(field: HTMLTextAreaElement) {
    const typed = field.value;
    const plain = replaceSmartPunctuation(typed);
    if (plain !== typed) {
      // Written to the field here, or React would move the cursor to the end.
      const cursor = replaceSmartPunctuation(typed.slice(0, field.selectionStart)).length;
      field.value = plain;
      field.setSelectionRange(cursor, cursor);
    }
    setReplacedValue(plain !== typed ? plain : '');
    onChange?.(plain);
  }

  return (
    // Only the border turns red: the label stays readable.
    <Field data-invalid={invalid} className="data-[invalid=true]:text-foreground">
      <div className="-mb-1 flex h-6 items-center">
        <FieldLabel htmlFor={id}>Plaintext</FieldLabel>
      </div>
      <InputGroup className="overflow-hidden desktop:min-h-[188px]">
        <InputGroupTextarea
          id={id}
          className={cn(
            'max-h-[calc(10lh+1rem)] min-h-28 font-mono break-all print:max-h-none [&::-webkit-scrollbar-track]:mt-4',
            !visible && '[-webkit-text-security:disc]',
          )}
          value={value}
          aria-invalid={invalid}
          readOnly={!onChange}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => changeValue(event.target)}
          onCopy={onCopy}
        />
        <InputGroupAddon align="block-end">
          {actions}
          <div className="ml-auto flex">
            <InputGroupButton
              size="icon-sm"
              aria-label={visible ? 'Hide Plaintext' : 'Show Plaintext'}
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </InputGroupButton>
            <CopyButton value={value} label="Plaintext" onCopy={onCopy} />
          </div>
        </InputGroupAddon>
      </InputGroup>
      {value && value === replacedValue && (
        <FieldDescription role="status">
          Curly quotes, long dashes, ellipses and special spaces were changed to plain ones.
        </FieldDescription>
      )}
    </Field>
  );
}
