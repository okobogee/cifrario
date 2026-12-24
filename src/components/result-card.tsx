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
        <CardTitle className="text-sm">{title}</CardTitle>
        <CardAction className="-translate-y-1.5">
          <CopyButton value={groups.join(" ")} label={title} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-base md:text-sm">
        {groups.map((group, index) => (
          <span key={index}>{group}</span>
        ))}
      </CardContent>
      <CardFooter className="justify-between border-t">
        <p className="font-medium text-muted-foreground">
          Checksum <span className="ml-2 font-mono text-base font-normal text-foreground md:text-sm">{checksum}</span>
        </p>
        <CopyButton value={checksum} label={`${title} checksum`} />
      </CardFooter>
    </Card>
  )
}
