'use client';

import { Download, FileText, FileCheck2, Sparkles } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const reportItems = [
  { title: 'Monthly constituency report', date: 'Updated 2h ago', status: 'Ready' },
  { title: 'Ward action bulletin', date: 'Queued for review', status: 'Draft' },
  { title: 'Citizen engagement summary', date: 'Published today', status: 'Live' },
];

export default function ReportsPage() {
  return (
    <PageShell
      title="Reports"
      description="Shareable summaries and policy-ready documents for stakeholders."
      actions={
        <Button variant="outline" size="sm" className="gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Export all
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={FileText}
              title="Latest reports"
              description="Prepared from fresh grievance and engagement data"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {reportItems.map((item) => (
              <div key={item.title} className="flex items-center justify-between rounded-xl border border-border/60 bg-background/70 p-3">
                <div>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                </div>
                <Badge variant="secondary">{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Sparkles}
              title="Executive brief"
              description="AI-generated highlights"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Road quality and drainage issues remain the most persistent drivers of civic dissatisfaction.</p>
            <p>Recent outreach campaigns improved response times by 14% in the eastern wards.</p>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3 text-foreground">
              <FileCheck2 className="h-4 w-4 text-success" />
              <span>3 reports aligned with current policy priorities</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
