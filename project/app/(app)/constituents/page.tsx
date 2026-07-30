'use client';

import { Users, Sparkles, MapPin, MessageSquareWarning } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const constituencyHighlights = [
  { label: 'Active citizens', value: '12.4K' },
  { label: 'Responded this month', value: '89%' },
  { label: 'Priority wards', value: '3' },
];

export default function ConstituentsPage() {
  return (
    <PageShell
      title="Constituents"
      description="Citizen profiles, outreach reach, and engagement trends across the constituency."
    >
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Users}
              title="Community snapshot"
              description="A high-level view of resident engagement"
            />
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            {constituencyHighlights.map((item) => (
              <div key={item.label} className="rounded-xl border border-border/60 bg-background/70 p-4">
                <p className="text-2xl font-semibold text-foreground">{item.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Sparkles}
              title="AI outreach signal"
              description="Most engaged neighborhoods"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Ward 7 has the strongest response rate this week.</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <MessageSquareWarning className="h-4 w-4 text-primary" />
              <span>Sanitation and drainage remain the most discussed concerns.</span>
            </div>
            <Badge variant="secondary" className="w-fit">24 new civic conversations today</Badge>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
