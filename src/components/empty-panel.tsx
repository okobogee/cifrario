import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/section-heading';
import { Empty, EmptyDescription } from '@/components/ui/empty';

export function EmptyPanel({ title, text }: { title: string; text: ReactNode }) {
  return (
    <section className="hidden gap-3 desktop:grid">
      <SectionHeading title={title} />
      <Empty className="h-38.5 rounded-2xl border dark:border-foreground/20">
        <EmptyDescription>{text}</EmptyDescription>
      </Empty>
    </section>
  );
}
