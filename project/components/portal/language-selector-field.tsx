'use client';

import { Globe } from 'lucide-react';

import { languages } from '@/lib/queries/portal-data';
import { cn } from '@/lib/utils';

interface LanguageSelectorFieldProps {
  value: string;
  onChange: (code: string) => void;
}

export function LanguageSelectorField({
  value,
  onChange,
}: LanguageSelectorFieldProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Globe className="h-4 w-4" />
        Choose your preferred language
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {languages.map((lang) => {
          const active = value === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onChange(lang.code)}
              className={cn(
                'flex flex-col items-start gap-0.5 rounded-xl border p-3 text-left transition-all duration-200',
                active
                  ? 'border-primary bg-primary-subtle ring-1 ring-primary'
                  : 'border-input bg-background hover:border-primary/40 hover:bg-muted/40'
              )}
              aria-pressed={active}
            >
              <span
                className={cn(
                  'text-base font-semibold',
                  active ? 'text-primary' : 'text-foreground'
                )}
              >
                {lang.nativeLabel}
              </span>
              <span className="text-xs text-muted-foreground">
                {lang.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
