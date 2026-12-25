import { AppIcon } from '@/components/app-icon';
import { HeaderActions } from '@/components/header-actions';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';

export function AppHeader() {
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-x-4 desktop:grid-cols-[1fr_auto_auto]">
      <div className="col-start-1 row-span-2 row-start-1 flex items-center gap-3">
        <AppIcon />
        <div>
          <h1 className="text-2xl leading-7 font-semibold tracking-tight">Cifrario Text</h1>
          <p className="text-xs text-balance text-muted-foreground">Encrypt your text, even by hand.</p>
        </div>
      </div>
      <nav
        aria-label="Mode"
        className="col-span-2 col-start-1 row-start-3 mt-6 desktop:col-span-1 desktop:col-start-2 desktop:row-span-2 desktop:row-start-1 desktop:mt-0 print:hidden"
      >
        <TabsList variant="line" className="w-full desktop:w-60">
          <TabsTrigger value="encrypt">Encrypt</TabsTrigger>
          <TabsTrigger value="decrypt">Decrypt</TabsTrigger>
        </TabsList>
      </nav>
      <HeaderActions />
    </header>
  );
}
