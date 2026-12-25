import type { ReactNode } from 'react';
import { InfoButton } from '@/components/info-button';
import { Field, FieldLabel } from '@/components/ui/field';

type Props = { id: string; label: string; help?: string; children: ReactNode };

export function SettingField({ id, label, help, children }: Props) {
  return (
    <Field orientation="horizontal">
      <div className="flex flex-1 items-center gap-1">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {help && <InfoButton label={label} text={help} />}
      </div>
      {children}
    </Field>
  );
}
