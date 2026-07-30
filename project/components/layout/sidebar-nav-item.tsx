'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SidebarNavItemProps {
  item: NavItem;
  collapsed: boolean;
}

export function SidebarNavItem({ item, collapsed }: SidebarNavItemProps) {
  const pathname = usePathname();
  const Icon: LucideIcon = item.icon;

  const isActive =
    item.href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const content = (
    <Link
      href={item.disabled ? '#' : item.href}
      aria-disabled={item.disabled}
      tabIndex={item.disabled ? -1 : undefined}
      className={cn(
        'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors duration-200',
        'focus-visible:ring-2 focus-visible:ring-ring',
        isActive
          ? 'bg-primary-subtle text-primary'
          : 'text-muted-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground',
        item.disabled && 'pointer-events-none opacity-50',
        collapsed && 'justify-center px-2'
      )}
    >
      {isActive && (
        <motion.span
          layoutId="sidebar-active-indicator"
          className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-primary"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      <Icon
        className={cn(
          'h-[1.15rem] w-[1.15rem] shrink-0 transition-transform duration-200',
          isActive
            ? 'text-primary'
            : 'text-muted-foreground group-hover:text-sidebar-foreground',
          !collapsed && 'group-hover:scale-110'
        )}
        strokeWidth={2}
      />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge ? (
            <Badge
              variant="secondary"
              className={cn(
                'h-5 min-w-[1.25rem] px-1.5 text-2xs font-semibold',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-sidebar-accent/20 text-sidebar-foreground'
              )}
            >
              {item.badge}
            </Badge>
          ) : null}
        </>
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-2">
            {item.label}
            {item.badge ? (
              <Badge variant="secondary" className="h-5 px-1.5 text-2xs">
                {item.badge}
              </Badge>
            ) : null}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return content;
}
