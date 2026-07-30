'use client';

import { Sparkles } from 'lucide-react';
import Link from 'next/link';

import { APP_NAME } from '@/lib/config/navigation';
import { cn } from '@/lib/utils';

export function BrandLogo({
  collapsed = false,
  className,
}: {
  collapsed?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        'group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
      aria-label={APP_NAME}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-muted text-primary-foreground shadow-glow transition-transform duration-300 ease-out-expo group-hover:scale-105">
        <Sparkles className="h-5 w-5" strokeWidth={2.25} />
      </span>
      {!collapsed && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            Priority<span className="text-primary">AI</span>
          </span>
          <span className="mt-0.5 text-2xs font-medium uppercase tracking-wider text-muted-foreground">
            Constituency OS
          </span>
        </span>
      )}
    </Link>
  );
}
