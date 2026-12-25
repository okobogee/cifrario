import { AppHeader } from '@/components/app-header';
import { DecryptScreen } from '@/components/decrypt-screen';
import { EncryptScreen } from '@/components/encrypt-screen';
import { Tabs, TabsContent } from '@/components/ui/tabs';

export default function App() {
  return (
    <main className="mx-auto grid max-w-[440px] grid-cols-1 px-5 py-6 min-[860px]:max-w-[1024px] min-[860px]:px-8 min-[860px]:py-12 print:max-w-none print:p-px">
      <Tabs defaultValue="encrypt" className="gap-7 min-[860px]:gap-10">
        <AppHeader />
        {/* Base UI makes panels focusable unless tabIndex is overridden. */}
        <TabsContent value="encrypt" keepMounted tabIndex={undefined}>
          <EncryptScreen />
        </TabsContent>
        <TabsContent value="decrypt" keepMounted tabIndex={undefined}>
          <DecryptScreen />
        </TabsContent>
      </Tabs>
    </main>
  );
}
