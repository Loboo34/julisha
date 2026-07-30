'use client';

import { Sparkles, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/**
 * A lightweight CSS/SVG mockup of the PriorityAI dashboard.
 * Reused across the hero and screenshots sections.
 */
export function DashboardMockup({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-xl border border-border bg-surface shadow-floating',
        className
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          priorityai.app/dashboard
        </span>
      </div>

      <div className="flex">
        {/* Mini sidebar */}
        {!compact && (
          <div className="hidden w-14 shrink-0 flex-col items-center gap-4 border-r border-border bg-sidebar py-4 sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-muted">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            <div className="mt-2 flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-accent/30">
              <div className="h-4 w-4 rounded bg-sidebar-foreground/60" />
            </div>
            <div className="h-8 w-8 rounded-lg bg-sidebar-foreground/10" />
            <div className="h-8 w-8 rounded-lg bg-sidebar-foreground/10" />
            <div className="h-8 w-8 rounded-lg bg-sidebar-foreground/10" />
          </div>
        )}

        {/* Main panel */}
        <div className="flex-1 p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-display text-sm font-semibold text-foreground">
                Priority Queue
              </div>
              <div className="text-2xs text-muted-foreground">
                AI-ranked by urgency
              </div>
            </div>
            <Badge className="gap-1 bg-primary text-2xs">
              <Sparkles className="h-3 w-3" /> Live
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <MockStat label="Open" value="1,284" tone="primary" />
            <MockStat label="Resolved" value="938" tone="success" />
            <MockStat label="Escalated" value="47" tone="warning" />
          </div>

          {/* Priority list */}
          <div className="mt-4 flex flex-col gap-2">
            {[
              {
                title: 'Water supply disruption — Ward 7',
                tag: 'Urgent',
                tone: 'warning',
                score: '94',
                icon: AlertTriangle,
              },
              {
                title: 'Road repair petition — NH-44 stretch',
                tag: 'High',
                tone: 'primary',
                score: '81',
                icon: TrendingUp,
              },
              {
                title: 'School infra audit — 12 govt schools',
                tag: 'Medium',
                tone: 'success',
                score: '63',
                icon: CheckCircle2,
              },
            ].map((row, i) => (
              <motion.div
                key={row.title}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-background p-2.5"
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-md',
                    row.tone === 'warning' &&
                      'bg-warning-subtle text-warning',
                    row.tone === 'primary' &&
                      'bg-primary-subtle text-primary',
                    row.tone === 'success' &&
                      'bg-success-subtle text-success'
                  )}
                >
                  <row.icon className="h-3.5 w-3.5" />
                </span>
                <span className="flex-1 truncate text-xs font-medium text-foreground">
                  {row.title}
                </span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-2xs font-semibold',
                    row.tone === 'warning' &&
                      'bg-warning-subtle text-warning',
                    row.tone === 'primary' &&
                      'bg-primary-subtle text-primary',
                    row.tone === 'success' &&
                      'bg-success-subtle text-success'
                  )}
                >
                  {row.tag}
                </span>
                <span className="font-mono text-xs font-semibold text-foreground">
                  {row.score}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MockStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'primary' | 'success' | 'warning';
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-2.5">
      <div className="text-2xs text-muted-foreground">{label}</div>
      <div
        className={cn(
          'mt-0.5 font-display text-base font-semibold',
          tone === 'primary' && 'text-primary',
          tone === 'success' && 'text-success',
          tone === 'warning' && 'text-warning'
        )}
      >
        {value}
      </div>
    </div>
  );
}
