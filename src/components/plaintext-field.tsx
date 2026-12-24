import { Eye, EyeOff } from "lucide-react"
import { useId, useState, type ReactNode } from "react"
import { CopyButton } from "@/components/copy-button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

type Props = {
  value: string
  invalid?: boolean
  onChange?: (value: string) => void
  actions?: ReactNode
}

export function PlaintextField({ value, invalid, onChange, actions }: Props) {
  const [visible, setVisible] = useState(false)
  const id = useId()
  return (
    <Field data-invalid={invalid}>
      <div className="-mb-1 flex h-6 items-center">
        <FieldLabel htmlFor={id}>Plaintext</FieldLabel>
      </div>
      <InputGroup>
        <InputGroupTextarea
          id={id}
          className={cn("min-h-28 font-mono break-all", !visible && "[-webkit-text-security:disc]")}
          value={value}
          aria-invalid={invalid}
          readOnly={!onChange}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => onChange?.(event.target.value)}
        />
        <InputGroupAddon align="block-end">
          {actions}
          <div className="ml-auto flex">
            <InputGroupButton
              size="icon-sm"
              aria-label={visible ? "Hide Plaintext" : "Show Plaintext"}
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </InputGroupButton>
            <CopyButton value={value} label="Plaintext" />
          </div>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}
