import { Binary, Eye, EyeOff } from 'lucide-react';
import { useCallback, useId, useState, type ReactNode } from 'react';
import { CopyButton } from '@/components/copy-button';
import { IconTooltip } from '@/components/icon-tooltip';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from '@/components/ui/input-group';
import { usePageHidden } from '@/hooks/use-page-hidden';
import { formatAsciiCodes } from '@/lib/pad/format-ascii-codes';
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
  const [showCodes, setShowCodes] = useState(false);
  // The codes are masked separately, so turning them off restores the text as it was.
  const [codesMasked, setCodesMasked] = useState(false);
  const revealed = showCodes ? !codesMasked : visible;
  const id = useId();
  const codes = showCodes ? formatAsciiCodes(value) : '';
  // Masking with CSS would also hide the spaces, which are the only places where the codes can wrap.
  const shownCodes = revealed ? codes : codes.replace(/[^ ]/g, '•');
  usePageHidden(
    useCallback(() => {
      setVisible(false);
      setShowCodes(false);
    }, []),
  );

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
        <FieldLabel htmlFor={id}>{showCodes ? 'Text (ASCII)' : 'Text'}</FieldLabel>
      </div>
      <InputGroup className="overflow-hidden desktop:min-h-[154px]">
        <InputGroupTextarea
          id={id}
          className={cn(
            'max-h-[calc(10lh+23px)] min-h-28 px-3.75 pt-3.75 font-mono break-all placeholder:[-webkit-text-security:none] desktop:min-h-0 print:max-h-none [&::-webkit-scrollbar-track]:mt-4',
            !revealed && !showCodes && '[-webkit-text-security:disc]',
            showCodes && 'break-normal [word-spacing:calc(1rem-1ch)] print:invisible',
          )}
          value={showCodes ? shownCodes : value}
          placeholder={onChange && !showCodes ? 'Enter your text' : undefined}
          aria-invalid={invalid}
          readOnly={!onChange || showCodes}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => changeValue(event.target)}
          onCopy={onCopy}
        />
        <InputGroupAddon align="block-end" className="p-3 max-[22.5rem]:gap-0.5">
          {actions}
          <div className="ml-auto flex">
            <IconTooltip label="ASCII codes">
              <InputGroupButton
                size="icon-sm"
                variant={showCodes ? 'secondary' : 'ghost'}
                aria-label="ASCII codes"
                aria-pressed={showCodes}
                onClick={() => {
                  setShowCodes(!showCodes);
                  setCodesMasked(false);
                }}
              >
                <Binary />
              </InputGroupButton>
            </IconTooltip>
            <IconTooltip label={revealed ? 'Hide text' : 'Show text'}>
              <InputGroupButton
                size="icon-sm"
                aria-label={revealed ? 'Hide text' : 'Show text'}
                onClick={() => (showCodes ? setCodesMasked(!codesMasked) : setVisible(!visible))}
              >
                {revealed ? <EyeOff /> : <Eye />}
              </InputGroupButton>
            </IconTooltip>
            <CopyButton value={showCodes ? codes : value} label={showCodes ? 'ASCII codes' : 'text'} onCopy={onCopy} />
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
