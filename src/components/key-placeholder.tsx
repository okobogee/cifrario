import { ResultCard } from '@/components/result-card';
import { Empty, EmptyDescription } from '@/components/ui/empty';

// A hidden, empty key card sizes the placeholder, so the dialog does not move when the key appears.
export function KeyPlaceholder() {
  return (
    <div className="grid *:[grid-area:1/1]">
      <div className="invisible" aria-hidden="true">
        <ResultCard title="Key" digits="" outdated={false} heightClass="h-[5.5lh]" />
      </div>
      <Empty className="rounded-2xl border p-6">
        <EmptyDescription>Your key will appear here.</EmptyDescription>
      </Empty>
    </div>
  );
}
