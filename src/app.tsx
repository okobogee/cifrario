import { AppFooter } from '@/components/app-footer';
import { AppHeader } from '@/components/app-header';
import { DecryptScreen } from '@/components/decrypt-screen';
import { EncryptScreen } from '@/components/encrypt-screen';
import { Tabs, TabsContent } from '@/components/ui/tabs';

export default function App() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-[440px] grid-cols-1 content-between px-5 py-6 desktop:max-w-[1024px] desktop:px-8 desktop:py-12 print:min-h-0 print:max-w-none print:p-px">
      <Tabs defaultValue="encrypt" className="gap-7 desktop:gap-10">
        <AppHeader />
        {/* Base UI makes panels focusable unless tabIndex is overridden. */}
        <TabsContent value="encrypt" keepMounted tabIndex={undefined}>
          <EncryptScreen />
        </TabsContent>
        <TabsContent value="decrypt" keepMounted tabIndex={undefined}>
          <DecryptScreen />
        </TabsContent>
      </Tabs>
      <AppFooter />
    </main>
  );
}
