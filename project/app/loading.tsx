import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-primary-subtle">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
        <div>
          <p className="font-medium text-foreground">Loading PriorityAI</p>
          <p className="text-sm text-muted-foreground">Preparing your workspace view…</p>
        </div>
      </div>
    </div>
  );
}
