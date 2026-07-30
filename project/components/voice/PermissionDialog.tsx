'use client';

import { AlertCircle, MicOff } from 'lucide-react';

interface PermissionDialogProps {
  title: string;
  message: string;
  onDismiss: () => void;
}

export function PermissionDialog({ title, message, onDismiss }: PermissionDialogProps) {
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-foreground" role="alert">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
          {title.includes('permission') ? <MicOff className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
        </div>
        <div className="flex-1">
          <div className="font-semibold">{title}</div>
          <p className="mt-1 leading-relaxed text-muted-foreground">{message}</p>
          <button
            type="button"
            onClick={onDismiss}
            className="mt-3 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
