'use client';

import { motion } from 'framer-motion';
import { Sparkles, Users, FileBarChart } from 'lucide-react';

import { DashboardMockup } from '@/components/marketing/dashboard-mockup';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Badge } from '@/components/ui/badge';
import { staggerContainer, staggerItem } from '@/lib/config/animations';
import { cn } from '@/lib/utils';

const screenshots = [
  {
    badge: 'Dashboard',
    icon: Sparkles,
    title: 'A priority queue, not an inbox',
    description:
      'Every grievance arrives pre-scored and ranked. Your team starts each day knowing exactly what to act on first.',
    mockup: <DashboardMockup />,
    flip: false,
  },
  {
    badge: 'Constituents',
    icon: Users,
    title: 'One record per citizen',
    description:
      'A complete history of interactions, resolved issues, and scheme eligibility — searchable and always in context.',
    mockup: <ConstituentMockup />,
    flip: true,
  },
  {
    badge: 'Reports',
    icon: FileBarChart,
    title: 'Impact you can report on',
    description:
      'Pre-built dashboards turn weeks of data-wrangling into a one-click export for committee reviews and public accountability.',
    mockup: <ReportsMockup />,
    flip: false,
  },
];

export function ScreenshotsSection() {
  return (
    <section
      id="screenshots"
      className="scroll-mt-20 border-t border-border bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Screenshots"
          title="See the workspace in action"
          description="Three views that replace the patchwork of spreadsheets, ticketing tools, and email threads your office runs on today."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 flex flex-col gap-16 md:gap-24"
        >
          {screenshots.map((shot) => {
            const Icon = shot.icon;
            return (
              <motion.div
                key={shot.title}
                variants={staggerItem}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div className={cn('order-2', shot.flip && 'lg:order-1')}>
                  <Badge
                    variant="secondary"
                    className="mb-4 gap-1.5 bg-primary-subtle text-primary"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {shot.badge}
                  </Badge>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    {shot.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    {shot.description}
                  </p>
                </div>
                <div
                  className={cn(
                    'order-1',
                    shot.flip ? 'lg:order-2' : 'lg:order-2'
                  )}
                >
                  {shot.mockup}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function ConstituentMockup() {
  const people = [
    { name: 'Ananya R.', ward: 'Ward 3', issues: 4, status: 'Active' },
    { name: 'Mohammed I.', ward: 'Ward 7', issues: 2, status: 'Resolved' },
    { name: 'Priya S.', ward: 'Ward 1', issues: 1, status: 'Pending' },
    { name: 'Karthik V.', ward: 'Ward 12', issues: 6, status: 'Escalated' },
  ];
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-background shadow-floating">
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          priorityai.app/constituents
        </span>
      </div>
      <div className="p-4 md:p-5">
        <div className="font-display text-sm font-semibold text-foreground">
          Constituents
        </div>
        <div className="text-2xs text-muted-foreground">48,200 records</div>

        <div className="mt-4 flex flex-col gap-2">
          {people.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-subtle text-2xs font-semibold text-primary">
                {p.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <div className="flex-1">
                <div className="text-xs font-semibold text-foreground">
                  {p.name}
                </div>
                <div className="text-2xs text-muted-foreground">{p.ward}</div>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {p.issues} issues
              </span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-2xs font-semibold',
                  p.status === 'Active' && 'bg-primary-subtle text-primary',
                  p.status === 'Resolved' && 'bg-success-subtle text-success',
                  p.status === 'Pending' && 'bg-warning-subtle text-warning',
                  p.status === 'Escalated' &&
                    'bg-destructive-subtle text-destructive'
                )}
              >
                {p.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportsMockup() {
  const bars = [42, 58, 73, 61, 84, 91, 78];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-background shadow-floating">
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          priorityai.app/reports
        </span>
      </div>
      <div className="p-4 md:p-5">
        <div className="font-display text-sm font-semibold text-foreground">
          Weekly resolution trend
        </div>
        <div className="text-2xs text-muted-foreground">
          Last 7 days · 938 resolved
        </div>

        <div className="mt-6 flex h-40 items-end justify-between gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'w-full rounded-t-md',
                  i === 5
                    ? 'bg-gradient-to-t from-primary to-primary-muted'
                    : 'bg-primary/25'
                )}
              />
              <span className="text-2xs text-muted-foreground">{days[i]}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            { label: 'Avg response', value: '2.4h' },
            { label: 'Satisfaction', value: '4.6/5' },
            { label: 'Backlog', value: '-18%' },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-surface p-3 text-center">
              <div className="font-display text-base font-semibold text-primary">
                {s.value}
              </div>
              <div className="text-2xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
