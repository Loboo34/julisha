'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Users, Clock, Frown, Gauge } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  priorityIssues,
  urgencyBadgeClass,
  statusBadgeClass,
} from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

export function PriorityRankingTable() {
  return (
    <div className="flex flex-col gap-4">
      <ScrollArea className="h-[380px] rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-card">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="w-[40px] text-center">#</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead className="hidden w-[90px] sm:table-cell">Ward</TableHead>
              <TableHead className="hidden w-[80px] md:table-cell">Reach</TableHead>
              <TableHead className="hidden w-[80px] lg:table-cell">
                Sentiment
              </TableHead>
              <TableHead className="w-[70px] text-center">Score</TableHead>
              <TableHead className="w-[80px]">Status</TableHead>
              <TableHead className="w-[40px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {priorityIssues.map((issue, i) => (
              <motion.tr
                key={issue.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                className="group cursor-pointer border-border transition-colors hover:bg-muted/40"
              >
                <TableCell className="py-3 text-center">
                  <span
                    className={cn(
                      'inline-flex h-6 w-6 items-center justify-center rounded-full text-2xs font-bold',
                      issue.urgency === 'critical'
                        ? 'bg-destructive-subtle text-destructive'
                        : issue.urgency === 'high'
                          ? 'bg-warning-subtle text-warning'
                          : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {i + 1}
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-foreground line-clamp-1">
                      {issue.subject}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-2xs text-muted-foreground">
                        {issue.id}
                      </span>
                      <span className="text-2xs text-muted-foreground">·</span>
                      <span className="text-2xs text-muted-foreground">
                        {issue.category}
                      </span>
                      <span className="text-2xs text-muted-foreground sm:hidden">
                        · {issue.ward}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden py-3 text-xs text-muted-foreground sm:table-cell">
                  {issue.ward}
                </TableCell>
                <TableCell className="hidden py-3 md:table-cell">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {issue.reach.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="hidden py-3 lg:table-cell">
                  <span className="flex items-center gap-1 text-xs">
                    <Frown
                      className={cn(
                        'h-3 w-3',
                        issue.sentiment < -50 ? 'text-destructive' : 'text-warning'
                      )}
                    />
                    <span
                      className={cn(
                        issue.sentiment < -50
                          ? 'text-destructive'
                          : 'text-muted-foreground'
                      )}
                    >
                      {issue.sentiment}
                    </span>
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex flex-col items-center gap-1">
                    <span className="font-mono text-sm font-bold text-foreground">
                      {issue.score}
                    </span>
                    <div className="h-1 w-12 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className={cn(
                          'h-full rounded-full',
                          issue.score > 85
                            ? 'bg-destructive'
                            : issue.score > 70
                              ? 'bg-warning'
                              : 'bg-primary'
                        )}
                        initial={{ width: 0 }}
                        animate={{ width: `${issue.score}%` }}
                        transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2 py-0.5 text-2xs font-semibold capitalize',
                      statusBadgeClass[issue.status]
                    )}
                  >
                    {issue.status.replace('-', ' ')}
                  </span>
                </TableCell>
                <TableCell className="py-3">
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" />
            AI-scored by urgency, reach & sentiment
          </span>
          <span className="hidden items-center gap-1 sm:flex">
            <Clock className="h-3.5 w-3.5" />
            Updated 2 min ago
          </span>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
