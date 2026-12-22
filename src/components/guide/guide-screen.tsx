import { AsciiTable } from "@/components/guide/ascii-table"
import { ChecksumExample } from "@/components/guide/checksum-example"
import { GuideCard } from "@/components/guide/guide-card"
import { GuideColumn } from "@/components/guide/guide-column"
import { DecryptExample, EncryptExample } from "@/components/guide/guide-example"

const encryptSteps = [
  "Write each character as its 3-digit code from the table below.",
  "Roll a 10-sided die (0–9) once per digit. This is your key.",
  "Subtract the key from the plaintext, digit by digit. Below zero, add 10. This is your cipher.",
]

const decryptSteps = [
  "Add the cipher and key, digit by digit, keeping only the last digit.",
  "Split into groups of 3 and look up each one.",
]

export function GuideScreen() {
  return (
    <div className="grid grid-cols-1 gap-4 text-sm leading-relaxed">
      <div className="max-w-prose">
        <h2 className="text-base font-semibold">How it works</h2>
        <p className="text-muted-foreground">
          You need both the cipher and the key to get your text back. Pen and paper is enough.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 min-[860px]:grid-cols-2 print:grid-cols-2">
        <GuideColumn
          title="Encrypt by hand"
          description="The Encrypt tab can do these steps for you."
          steps={encryptSteps}
        >
          <EncryptExample />
        </GuideColumn>
        <GuideColumn
          title="Decrypt by hand"
          description="The Decrypt tab can do these steps for you."
          steps={decryptSteps}
        >
          <DecryptExample />
        </GuideColumn>
      </div>
      <GuideCard title="Keep it safe">
        <ul className="grid list-disc gap-2 pl-5">
          <li>Use each key once, and never make up its digits yourself.</li>
          <li>Store the cipher and key apart.</li>
          <li>
            To check a copy, add its 3-digit groups. The last three digits of the total are the
            checksum.
            <ChecksumExample />
          </li>
          <li>Keep a printout of this page with your backups.</li>
        </ul>
      </GuideCard>
      <GuideCard title="Character codes (ASCII)">
        <AsciiTable />
      </GuideCard>
    </div>
  )
}
