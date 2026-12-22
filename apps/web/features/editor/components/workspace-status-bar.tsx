export function WorkspaceStatusBar() {
  return (
    <footer className="flex h-status min-w-0 items-center justify-between gap-3 border-t border-line bg-background px-4 text-label text-muted-foreground">
      <span>Guest workspace</span>
      <span>Layout preview</span>
    </footer>
  );
}
