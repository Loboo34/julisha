'use client';

import { ArrowUpRight, BarChart3, Clock3, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const focusAreas = [
  { label: 'Road quality', value: 84, tone: 'bg-primary' },
  { label: 'Drainage', value: 76, tone: 'bg-amber-500' },
  { label: 'Public transport', value: 68, tone: 'bg-sky-500' },
];

const trendCards = [
  { label: 'Response velocity', value: '+14%', detail: 'faster than target' },
  { label: 'Citizen satisfaction', value: '4.6/5', detail: 'highest in 8 wards' },
  { label: 'Escalation rate', value: '11%', detail: 'down 3% this month' },
];

export default function AnalyticsPage() {
  return (
    <PageShell
      title="Analytics"
      description="Performance trends, ward intelligence, and civic signal health."
      actions={
        <Button variant="outline" size="sm" className="gap-1.5">
          <BarChart3 className="h-3.5 w-3.5" />
          Export snapshot
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/8 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Target}
              title="Ward performance pulse"
              description="Signal strength across the constituency"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-semibold tracking-tight text-foreground">+24.3%</p>
                <p className="text-sm text-muted-foreground">Issue resolution improvement this quarter</p>
              </div>
              <Badge className="bg-success/15 text-success">
                <ArrowUpRight className="mr-1 h-3 w-3" />
                Trending up
              </Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {trendCards.map((item) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-border/60 bg-background/70 p-3"
                >
                  <p className="text-lg font-semibold text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-2xs text-primary">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Sparkles}
              title="Opportunity focus"
              description="Highest leverage interventions"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            {focusAreas.map((area) => (
              <div key={area.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{area.label}</span>
                  <span className="font-medium text-muted-foreground">{area.value}%</span>
                </div>
                <Progress value={area.value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-xl bg-primary-subtle p-2 text-primary">
              <Clock3 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Average resolution time</p>
              <p className="text-sm text-muted-foreground">3.1 days</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-xl bg-success/15 p-2 text-success">
              <ArrowUpRight className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Escalation recovery</p>
              <p className="text-sm text-muted-foreground">82% of escalations closed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-xl bg-amber-500/15 p-2 text-amber-600">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Ward coverage</p>
              <p className="text-sm text-muted-foreground">8/8 wards monitored</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
