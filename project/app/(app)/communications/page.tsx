'use client';

import { Send, Sparkles, Clock3, Users } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const campaigns = [
  {
    title: 'Ward 7 SMS follow-up',
    details: 'Delivered to 1,240 residents with a 21% higher response rate.',
  },
  {
    title: 'Drainage advisory push',
    details: 'Multilingual update sent ahead of the weekend rain alert.',
  },
  {
    title: 'Public works coordination',
    details: 'Shared the latest assigned teams and status with local partners.',
  },
];

export default function CommunicationsPage() {
  return (
    <PageShell
      title="Communications"
      description="Coordinate outreach campaigns, status updates, and community communications from one place."
      actions={
        <Button variant="outline" size="sm" className="gap-1.5">
          <Send className="h-3.5 w-3.5" />
          New broadcast
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Send}
              title="Recent broadcasts"
              description="Your most recent outreach activity"
            />
          </CardHeader>
          <CardContent className="space-y-3">
            {campaigns.map((campaign) => (
              <div key={campaign.title} className="rounded-xl border border-border/60 bg-background/70 p-3">
                <p className="font-medium text-foreground">{campaign.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{campaign.details}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Sparkles}
              title="Community pulse"
              description="What residents are hearing"
            />
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <Users className="h-4 w-4 text-primary" />
              <span>3,180 residents were reached via the latest multilingual update.</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <Clock3 className="h-4 w-4 text-primary" />
              <span>Average delivery time remains under 8 minutes for urgent alerts.</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
