'use client';

import { Landmark, CheckCircle2, ArrowRight } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const schemes = [
  { name: 'Urban sanitation grants', status: 'Eligible' },
  { name: 'Road resurfacing support', status: 'In review' },
  { name: 'Water infrastructure rebate', status: 'Eligible' },
];

export default function SchemesPage() {
  return (
    <PageShell
      title="Schemes"
      description="Review public welfare schemes and their fit with ongoing constituency needs."
    >
      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Landmark}
              title="Available schemes"
              description="Programs relevant to current civic priorities"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {schemes.map((scheme) => (
              <div key={scheme.name} className="flex items-center justify-between rounded-xl border border-border/60 bg-background/70 p-3">
                <span className="font-medium text-foreground">{scheme.name}</span>
                <span className="text-sm text-muted-foreground">{scheme.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={CheckCircle2}
              title="Matching summary"
              description="Most relevant support options"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Two schemes align strongly with current drainage and sanitation priorities in the eastern wards.</p>
            <Button variant="outline" size="sm" className="gap-1.5">
              Explore eligibility <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
