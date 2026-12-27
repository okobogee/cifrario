import { AppHeader } from '@/components/app-header';
import { DecryptScreen } from '@/components/decrypt-screen';
import { EncryptScreen } from '@/components/encrypt-screen';
import { Tabs, TabsContent } from '@/components/ui/tabs';

export default function App() {
  return (
    <main className="mx-auto max-w-[440px] p-5 desktop:max-w-[1024px] desktop:px-8 desktop:py-8 print:max-w-none print:p-px">
      <Tabs defaultValue="encrypt" className="gap-6 desktop:gap-10">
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
