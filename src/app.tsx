import { AppHeader } from '@/components/app-header';
import { DecryptScreen } from '@/components/decrypt-screen';
import { EncryptScreen } from '@/components/encrypt-screen';
import { GuideSheet } from '@/components/guide/guide-sheet';
import { Tabs, TabsContent } from '@/components/ui/tabs';

const columnClass = 'mx-auto max-w-[440px] px-5 desktop:max-w-[1024px] desktop:px-8 print:max-w-none print:px-px';
// The header reserves the same space as the panels, so both stay aligned next to a scrollbar.
const gutterClass = 'pointer-fine:[scrollbar-gutter:stable_both-edges] print:overflow-visible';
// Relative, so hidden absolute elements inside a panel cannot make the whole page scroll.
const panelClass = `relative min-h-0 overflow-y-auto overscroll-y-contain ${gutterClass}`;
const panelColumnClass = `${columnClass} pt-4 pb-5 desktop:pt-8 desktop:pb-8 print:pb-px`;

export default function App() {
  return (
    <main className="h-dvh print:h-auto">
      <Tabs defaultValue="encrypt" className="h-full gap-0">
        <div className={`shrink-0 overflow-hidden ${gutterClass}`}>
          <div className={`${columnClass} pt-5 pb-2 desktop:pt-8 print:pt-px`}>
            <AppHeader />
          </div>
        </div>
        {/* Base UI makes panels focusable unless tabIndex is overridden. */}
        <TabsContent value="encrypt" keepMounted tabIndex={undefined} className={panelClass}>
          <div className={panelColumnClass}>
            <EncryptScreen />
          </div>
        </TabsContent>
        <TabsContent value="decrypt" keepMounted tabIndex={undefined} className={panelClass}>
          <div className={panelColumnClass}>
            <DecryptScreen />
          </div>
        </TabsContent>
      </Tabs>
      <GuideSheet />
    </main>
  );
}
