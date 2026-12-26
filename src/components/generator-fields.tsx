import { SettingField } from '@/components/setting-field';
import { Stepper } from '@/components/stepper';
import { Field, FieldError, FieldGroup, FieldTitle } from '@/components/ui/field';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { characterTypes, validateGeneratorOptions, type GeneratorOptions } from '@/lib/generator/generator-options';

export type GeneratorFieldsProps = {
  options: GeneratorOptions;
  onChange: (options: GeneratorOptions) => void;
};

const switches = [
  ...characterTypes,
  {
    option: 'avoidAmbiguous',
    label: 'Avoid ambiguous characters',
    help: 'Leaves out look-alike characters: I, O, l, 0 and 1.',
  },
] as const;

const minimums = [
  { option: 'minimumNumbers', type: 'includeNumbers', label: 'Minimum numbers' },
  { option: 'minimumSpecial', type: 'includeSpecial', label: 'Minimum special characters' },
] as const;

export function GeneratorFields({ options, onChange }: GeneratorFieldsProps) {
  const update = (changes: Partial<GeneratorOptions>) => onChange({ ...options, ...changes });
  return (
    <FieldGroup className="gap-4">
      <Field>
        <div className="flex justify-between">
          <FieldTitle id="lengthLabel">Length</FieldTitle>
          <span className="font-mono">{options.length}</span>
        </div>
        <Slider
          data-base-ui-swipe-ignore
          aria-labelledby="lengthLabel"
          min={5}
          max={128}
          value={[options.length]}
          onValueChange={(value) => update({ length: [value].flat()[0] })}
        />
      </Field>
      {switches.map((setting) => (
        <SettingField
          key={setting.option}
          id={setting.option}
          label={setting.label}
          help={'help' in setting ? setting.help : undefined}
        >
          <Switch
            id={setting.option}
            checked={options[setting.option]}
            onCheckedChange={(checked) => update({ [setting.option]: checked })}
          />
        </SettingField>
      ))}
      {minimums.map(({ option, type, label }) => (
        <SettingField
          key={option}
          id={option}
          label={label}
          help="Guarantees at least this many, for sites that require them."
        >
          <Stepper
            id={option}
            label={label}
            min={1}
            max={9}
            disabled={!options[type]}
            value={options[option]}
            onChange={(value) => update({ [option]: value })}
          />
        </SettingField>
      ))}
      <FieldError>{validateGeneratorOptions(options)}</FieldError>
    </FieldGroup>
  );
}
