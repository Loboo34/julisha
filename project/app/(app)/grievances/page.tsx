'use client';

import { MessageSquareWarning, ArrowRight, Clock3, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const grievanceQueue = [
  { id: 'GRV-2011', label: 'Waterlogging near 4th Cross Road', status: 'In progress' },
  { id: 'GRV-2015', label: 'Streetlight outage near the market lane', status: 'Acknowledged' },
  { id: 'GRV-2021', label: 'Garbage pileup on Ward 12 service road', status: 'New' },
];

export default function GrievancesPage() {
  return (
    <PageShell
      title="Grievances"
      description="Monitor incoming issues, triage urgency, and review current action status."
    >
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={MessageSquareWarning}
              title="Live queue"
              description="Latest grievances ready for review"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {grievanceQueue.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl border border-border/60 bg-background/70 p-3">
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.id}</p>
                </div>
                <Badge variant="secondary">{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-success/20 bg-success/10">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={ShieldCheck}
              title="Triage health"
              description="Current queue quality"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <Clock3 className="h-4 w-4 text-primary" />
              <span>Average time to first response is 2.1 hours.</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <ShieldCheck className="h-4 w-4 text-success" />
              <span>91% of urgent issues have an assigned owner.</span>
            </div>
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link href="/issues/1">
                Review issue details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
