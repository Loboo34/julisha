'use client';

import { motion } from 'framer-motion';
import { Globe, EyeOff, ArrowUpRight } from 'lucide-react';

import { ScrollArea } from '@/components/ui/scroll-area';
import {
  recentSubmissions,
  statusBadgeClass,
  priorityBadgeClass,
} from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

export function RecentSubmissionsFeed() {
  return (
    <ScrollArea className="h-[320px] pr-4">
      <div className="flex flex-col gap-2">
        {recentSubmissions.map((sub, i) => (
          <motion.div
            key={sub.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3 transition-all duration-200 hover:border-primary/30 hover:shadow-subtle"
          >
            {/* Priority indicator */}
            <span
              className={cn(
                'h-9 w-1 shrink-0 rounded-full',
                sub.priority === 'urgent'
                  ? 'bg-destructive'
                  : sub.priority === 'high'
                    ? 'bg-warning'
                    : sub.priority === 'medium'
                      ? 'bg-info'
                      : 'bg-muted'
              )}
            />

            <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="font-mono text-2xs font-semibold text-muted-foreground">
                  {sub.id}
                </span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-2xs font-semibold capitalize',
                    statusBadgeClass[sub.status]
                  )}
                >
                  {sub.status.replace('-', ' ')}
                </span>
              </div>
              <span className="truncate text-sm font-medium text-foreground">
                {sub.subject}
              </span>
              <div className="flex items-center gap-2 text-2xs text-muted-foreground">
                <span>{sub.category}</span>
                <span>·</span>
                <span>{sub.ward}</span>
                <span>·</span>
                {sub.anonymous ? (
                  <span className="flex items-center gap-0.5">
                    <EyeOff className="h-2.5 w-2.5" />
                    Anon
                  </span>
                ) : (
                  <span className="flex items-center gap-0.5">
                    <Globe className="h-2.5 w-2.5" />
                    {sub.language}
                  </span>
                )}
                <span>·</span>
                <span>{sub.submittedAt}</span>
              </div>
            </div>

            <span
              className={cn(
                'shrink-0 rounded-full px-2 py-0.5 text-2xs font-semibold capitalize',
                priorityBadgeClass[sub.priority]
              )}
            >
              {sub.priority}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </ScrollArea>
  );
}
