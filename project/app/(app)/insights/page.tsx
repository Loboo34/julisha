'use client';

import { Sparkles, Brain, TrendingUp, MessagesSquare } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

export default function InsightsPage() {
  return (
    <PageShell
      title="Insights"
      description="Gemma-powered analysis distilled into local action points."
    >
      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Brain}
              title="Narrative summary"
              description="What residents are signaling most frequently"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Drainage and road quality issues are dominating the conversation this month. Residents show highest frustration around repeated waterlogging and delayed repair response.</p>
            <p>Sentiment is improving in wards that received proactive outreach and clearer service updates.</p>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={TrendingUp}
              title="Trend highlights"
              description="Momentum across the last 14 days"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Issue intensity is 14% lower in wards with recent field visits.</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <MessagesSquare className="h-4 w-4 text-primary" />
              <span>Community reach improved after multilingual status updates.</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
