export function AppFooter() {
  return (
    <footer className="mt-10 text-center text-xs text-muted-foreground print:hidden">
      Everything runs on your device. <span className="inline-block">Nothing you enter is saved or sent anywhere.</span>
      <span className="mt-1 block">Version {__APP_VERSION__}</span>
    </footer>
  );
}
