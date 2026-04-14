export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex items-center gap-3 rounded-full border border-border bg-background px-5 py-3 shadow-sm">
        <div className="h-3 w-3 animate-pulse rounded-full bg-emerald-500" />
        <p className="text-sm font-medium text-muted-foreground">Loading Africleaning Services...</p>
      </div>
    </div>
  );
}
