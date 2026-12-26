import { ResultCard } from '@/components/result-card';
import { Empty, EmptyDescription } from '@/components/ui/empty';
import { defaultCharacters } from '@/hooks/use-key-generation';

// A hidden key card of the default length sizes the placeholder, so the dialog does not jump when the key appears.
export function KeyPlaceholder() {
  return (
    <div className="grid *:[grid-area:1/1]">
      <div className="invisible" aria-hidden="true">
        <ResultCard title="Key" digits={'0'.repeat(defaultCharacters * 3)} outdated={false} className="" />
      </div>
      <Empty className="rounded-2xl border p-6">
        <EmptyDescription>Your key will appear here.</EmptyDescription>
      </Empty>
    </div>
  );
}
