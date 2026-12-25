import { SectionHeading } from '@/components/section-heading';
import { Empty, EmptyDescription } from '@/components/ui/empty';

export function EmptyPanel({ title, text }: { title: string; text: string }) {
  return (
    <section className="hidden gap-3 min-[860px]:grid">
      <SectionHeading title={title} />
      <Empty className="h-56 rounded-2xl border lg:h-47.25">
        <EmptyDescription>{text}</EmptyDescription>
      </Empty>
    </section>
  );
}
