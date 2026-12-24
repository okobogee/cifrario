import { HeaderActions } from "@/components/header-actions"
import { TabsList, TabsTrigger } from "@/components/ui/tabs"

export function AppHeader() {
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-x-4 min-[860px]:grid-cols-[1fr_auto_auto]">
      <h1 className="col-span-2 text-center text-2xl font-semibold tracking-tight min-[860px]:col-span-1 min-[860px]:text-left">
        Cifrario Text
      </h1>
      <p className="col-span-2 mt-2 text-center text-sm text-balance text-muted-foreground min-[860px]:col-span-1 min-[860px]:col-start-1 min-[860px]:mt-0 min-[860px]:text-left">
        Encrypt your text, even by hand.
      </p>
      <nav
        aria-label="Mode"
        className="col-span-2 row-start-4 mt-4 print:hidden min-[860px]:col-span-1 min-[860px]:col-start-2 min-[860px]:row-span-2 min-[860px]:row-start-1 min-[860px]:mt-0"
      >
        <TabsList variant="line" className="w-full min-[860px]:w-60">
          <TabsTrigger value="encrypt">Encrypt</TabsTrigger>
          <TabsTrigger value="decrypt">Decrypt</TabsTrigger>
        </TabsList>
      </nav>
      <HeaderActions />
    </header>
  )
}
