'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useEffect } from 'react';
import { Menu, X, ArrowLeft, Ticket } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const portalLinks = [
  { label: 'Submit', href: '/portal' },
  { label: 'Track', href: '/portal/track' },
  { label: 'How it works', href: '/#how-it-works' },
];

export function PortalShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <header
        className={cn(
          'sticky top-0 z-[60] transition-all duration-300',
          scrolled
            ? 'border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60'
            : 'border-b border-transparent bg-background'
        )}
      >
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to site</span>
            </Link>
          </div>

          <Link href="/portal" className="flex items-center" aria-label="Citizen Portal home">
            <span className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-muted text-primary-foreground">
                <Ticket className="h-4 w-4" />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                Citizen Portal
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="hidden items-center gap-1 md:flex">
              {portalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {mobileOpen && (
          <div className="border-b border-border bg-background md:hidden">
            <div className="flex flex-col gap-1 px-4 py-3">
              {portalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8 md:py-12">
          {children}
        </div>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row md:px-8">
          <BrandLogo collapsed />
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} PriorityAI Citizen Portal
          </p>
        </div>
      </footer>
    </div>
  );
}
