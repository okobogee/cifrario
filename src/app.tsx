import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { DecryptScreen } from "@/components/decrypt-screen"
import { EncryptScreen } from "@/components/encrypt-screen"
import { GuideScreen } from "@/components/guide/guide-screen"
import { Tabs, TabsContent } from "@/components/ui/tabs"

export default function App() {
  const [mode, setMode] = useState("encrypt")
  const [guideOpen, setGuideOpen] = useState(false)

  function selectMode(nextMode: string) {
    setMode(nextMode)
    setGuideOpen(false)
  }

  return (
    <main className="mx-auto grid max-w-[440px] grid-cols-1 px-5 py-6 min-[860px]:max-w-[1024px] min-[860px]:px-8 min-[860px]:py-12 print:max-w-none print:p-px">
      <Tabs
        value={guideOpen ? null : mode}
        onValueChange={selectMode}
        className="gap-7 min-[860px]:gap-10"
      >
        <AppHeader guideOpen={guideOpen} onToggleGuide={() => setGuideOpen(!guideOpen)} />
        <TabsContent value="encrypt" keepMounted>
          <EncryptScreen />
        </TabsContent>
        <TabsContent value="decrypt" keepMounted>
          <DecryptScreen />
        </TabsContent>
        {guideOpen && <GuideScreen />}
      </Tabs>
    </main>
  )
}
