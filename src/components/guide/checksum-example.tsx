import { cipher, key } from "@/lib/guide-example"
import { calculateChecksum, sumGroups } from "@/lib/pad/calculate-checksum"
import { splitIntoGroups } from "@/lib/pad/split-into-groups"

const examples = [
  { label: "Cipher", digits: cipher },
  { label: "Key", digits: key },
]

export function ChecksumExample() {
  return (
    <span className="block text-muted-foreground">
      {examples.map(({ label, digits }) => (
        <span key={label} className="block">
          {label} in the example:{" "}
          <span className="font-mono">
            {splitIntoGroups(digits).join(" + ")} = {sumGroups(digits)} →{" "}
            {calculateChecksum(digits)}
          </span>
        </span>
      ))}
    </span>
  )
}
