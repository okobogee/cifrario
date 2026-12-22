import { CopyButton } from "@/components/copy-button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { calculateChecksum } from "@/lib/pad/calculate-checksum"
import { splitIntoGroups } from "@/lib/pad/split-into-groups"

export function ResultCard({ title, digits }: { title: string; digits: string }) {
  const checksum = calculateChecksum(digits)
  const groups = splitIntoGroups(digits)
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardAction>
          <CopyButton value={groups.join(" ")} label={title.toLowerCase()} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-base">
        {groups.map((group, index) => (
          <span key={index}>{group}</span>
        ))}
      </CardContent>
      <CardFooter className="justify-between border-t">
        <p className="text-muted-foreground">
          Checksum <span className="ml-2 font-mono text-base text-foreground">{checksum}</span>
        </p>
        <CopyButton value={checksum} label={`${title.toLowerCase()} checksum`} />
      </CardFooter>
    </Card>
  )
}
