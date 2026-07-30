'use client';

import { PanelLeftClose, PanelLeftOpen, LifeBuoy } from 'lucide-react';
import Link from 'next/link';

import { BrandLogo } from '@/components/layout/brand-logo';
import { SidebarNavItem } from '@/components/layout/sidebar-nav-item';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { navSections } from '@/lib/config/navigation';
import { useUIStore } from '@/lib/store/ui-store';
import { cn } from '@/lib/utils';

export function Sidebar({ forceExpanded = false }: { forceExpanded?: boolean }) {
  const storeCollapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggle = useUIStore((s) => s.toggleSidebar);
  const collapsed = forceExpanded ? false : storeCollapsed;

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-300 ease-out-expo',
        forceExpanded
          ? 'w-[280px]'
          : 'fixed inset-y-0 left-0 z-sidebar',
        collapsed ? 'w-[68px]' : 'w-[264px]'
      )}
      aria-label="Primary navigation"
    >
      {/* Brand */}
      <div className="flex h-16 items-center px-4">
        <BrandLogo collapsed={collapsed} />
      </div>

      <Separator className="bg-sidebar-border" />

      {/* Navigation */}
      <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-6">
          {navSections.map((section) => (
            <div key={section.id} className="flex flex-col gap-1">
              {section.label && !collapsed && (
                <p className="px-3 pb-1 text-2xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                  {section.label}
                </p>
              )}
              {collapsed && section.label && (
                <Separator className="my-1 bg-sidebar-border/60" />
              )}
              {section.items.map((item) => (
                <SidebarNavItem
                  key={item.key}
                  item={item}
                  collapsed={collapsed}
                />
              ))}
            </div>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="mt-auto px-3 pb-4">
        <Separator className="mb-3 bg-sidebar-border" />
        <div className="flex flex-col gap-1">
          {collapsed ? (
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="text-muted-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
                  >
                    <Link href="/settings" aria-label="Help & support">
                      <LifeBuoy className="h-[1.15rem] w-[1.15rem]" />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Help & support</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
            >
              <LifeBuoy className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} />
              <span>Help & support</span>
            </Link>
          )}

          {collapsed ? (
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggle}
                    className="text-muted-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
                    aria-label="Expand sidebar"
                  >
                    <PanelLeftOpen className="h-[1.15rem] w-[1.15rem]" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Expand</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <Button
              variant="ghost"
              onClick={toggle}
              className="justify-start gap-3 px-3 text-muted-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
            >
              <PanelLeftClose className="h-[1.15rem] w-[1.15rem]" />
              <span>Collapse</span>
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
