'use client';

import { ArrowRight, Lightbulb, Sparkles, ShieldCheck } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const recommendations = [
  {
    title: 'Deploy mobile sanitation crew',
    impact: 'High impact',
    summary: 'Target high-traffic wards with backlog spikes over the next 48 hours.',
  },
  {
    title: 'Launch ward-level outreach',
    impact: 'Medium impact',
    summary: 'Send multilingual SMS prompts to unresolved complaints older than 7 days.',
  },
  {
    title: 'Prioritize drainage mitigation',
    impact: 'High impact',
    summary: 'Focus budget on flooding hotspots before the monsoon surge.',
  },
];

export default function RecommendationsPage() {
  return (
    <PageShell
      title="Recommendations"
      description="AI-suggested next actions to improve response quality and civic impact."
      actions={
        <Button variant="default" size="sm" className="gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Generate plan
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Lightbulb}
              title="Recommended actions"
              description="Ranked by urgency, reach, and feasibility"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {recommendations.map((item) => (
              <div key={item.title} className="rounded-xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <Badge className="bg-primary-subtle text-primary">{item.impact}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                <Button variant="ghost" size="sm" className="mt-3 gap-1.5 px-0 text-primary">
                  Review action <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-success/20 bg-success/10">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={ShieldCheck}
              title="Confidence score"
              description="Suggested by local pattern analysis"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Confidence is high for interventions tied to recurring drainage and sanitation complaints.</p>
            <p>Recommended actions align with ward-level service capacity and recent SLA performance.</p>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
