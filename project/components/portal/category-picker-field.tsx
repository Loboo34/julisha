'use client';

import {
  Droplets,
  Construction,
  Trash2,
  Zap,
  Stethoscope,
  GraduationCap,
  ShieldAlert,
  CircleDot,
  type LucideIcon,
} from 'lucide-react';

import { categories } from '@/lib/queries/portal-data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Construction,
  Trash2,
  Zap,
  Stethoscope,
  GraduationCap,
  ShieldAlert,
  CircleDot,
};

interface CategoryPickerFieldProps {
  value: string;
  onChange: (id: string) => void;
}

export function CategoryPickerField({
  value,
  onChange,
}: CategoryPickerFieldProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {categories.map((cat) => {
        const Icon = iconMap[cat.icon] ?? CircleDot;
        const active = value === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className={cn(
              'group flex flex-col items-center gap-2 rounded-xl border p-4 transition-all duration-200',
              active
                ? 'border-primary bg-primary-subtle ring-1 ring-primary'
                : 'border-input bg-background hover:border-primary/40 hover:bg-muted/40'
            )}
            aria-pressed={active}
          >
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground group-hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span
              className={cn(
                'text-xs font-medium',
                active ? 'text-primary' : 'text-foreground'
              )}
            >
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
