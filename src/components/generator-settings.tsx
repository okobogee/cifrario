import { SlidersHorizontal } from "lucide-react"
import { SettingField } from "@/components/setting-field"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroupButton } from "@/components/ui/input-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  characterTypes,
  validateGeneratorOptions,
  type GeneratorOptions,
} from "@/lib/generator/generator-options"

type Props = { options: GeneratorOptions; onChange: (options: GeneratorOptions) => void }

const switches = [
  ...characterTypes,
  {
    option: "avoidAmbiguous",
    label: "Avoid ambiguous characters",
    help: "Leaves out look-alike characters: I, O, l, 0 and 1.",
  },
] as const

const minimums = [
  { option: "minimumNumbers", type: "includeNumbers", label: "Minimum numbers" },
  { option: "minimumSpecial", type: "includeSpecial", label: "Minimum special characters" },
] as const

export function GeneratorSettings({ options, onChange }: Props) {
  const update = (changes: Partial<GeneratorOptions>) => onChange({ ...options, ...changes })
  return (
    <Dialog>
      <DialogTrigger render={<InputGroupButton size="icon-sm" aria-label="Generator settings" />}>
        <SlidersHorizontal />
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generator settings</DialogTitle>
        </DialogHeader>
        <FieldGroup className="gap-4">
          <Field>
            <div className="flex justify-between">
              <FieldTitle id="lengthLabel">Length</FieldTitle>
              <span className="font-mono">{options.length}</span>
            </div>
            <Slider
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
              help={"help" in setting ? setting.help : undefined}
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
              <Input
                id={option}
                className="w-20"
                type="number"
                min={0}
                max={9}
                disabled={!options[type]}
                value={options[option]}
                onChange={(event) =>
                  update({
                    [option]: Math.min(9, Math.max(0, Math.trunc(Number(event.target.value)))),
                  })
                }
              />
            </SettingField>
          ))}
          <FieldError>{validateGeneratorOptions(options)}</FieldError>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
