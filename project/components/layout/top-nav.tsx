'use client';

import { Bell, Menu, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { ThemeToggle } from '@/components/theme/theme-toggle';
import { BrandLogo } from '@/components/layout/brand-logo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { flatNavItems, APP_NAME } from '@/lib/config/navigation';
import { useUIStore } from '@/lib/store/ui-store';
import { cn } from '@/lib/utils';

function useCurrentPageTitle(pathname: string): string {
  if (pathname === '/dashboard') return 'Dashboard';
  const match = flatNavItems.find(
    (i) => pathname === i.href || pathname.startsWith(`${i.href}/`)
  );
  return match?.label ?? 'PriorityAI';
}

export function TopNav() {
  const pathname = usePathname();
  const pageTitle = useCurrentPageTitle(pathname);
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggleMobileSidebar = useUIStore((s) => s.toggleMobileSidebar);

  return (
    <header
      className={cn(
        'sticky top-0 z-navbar flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/60',
        'transition-[padding] duration-300 ease-out-expo',
        collapsed ? 'md:pl-[84px]' : 'md:pl-[280px]'
      )}
    >
      {/* Mobile brand + menu */}
      <div className="flex items-center gap-2 md:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMobileSidebar}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <BrandLogo />
      </div>

      {/* Desktop page title */}
      <div className="hidden flex-col leading-none md:flex">
        <h1 className="text-base font-semibold tracking-tight text-foreground">
          {pageTitle}
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Search — desktop */}
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search constituents, grievances…"
            className="h-9 w-56 pl-9 pr-12 lg:w-72"
            aria-label="Search"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 select-none rounded border border-border bg-muted px-1.5 font-mono text-2xs text-muted-foreground lg:inline-block">
            ⌘K
          </kbd>
        </div>

        {/* Search icon — mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </Button>

        <Separator orientation="vertical" className="mx-1 h-6" />

        <ThemeToggle />

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="h-[1.15rem] w-[1.15rem]" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex h-9 items-center gap-2 rounded-full px-1 pr-2"
              aria-label="Account menu"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary-subtle text-2xs font-semibold text-primary">
                  MLA
                </AvatarFallback>
              </Avatar>
              <span className="hidden flex-col items-start leading-none lg:flex">
                <span className="text-xs font-semibold text-foreground">
                  Hon. Member
                </span>
                <span className="text-2xs text-muted-foreground">
                  Constituency Lead
                </span>
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{APP_NAME}</span>
                <span className="text-2xs font-normal text-muted-foreground">
                  demo@priorityai.app
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Workspace settings</DropdownMenuItem>
            <DropdownMenuItem>
              Notifications
              <Badge variant="secondary" className="ml-auto h-5 px-1.5 text-2xs">
                3
              </Badge>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
