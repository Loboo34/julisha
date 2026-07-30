'use client';

import { ArrowLeft, MessageSquareWarning, Clock3, Users, Sparkles } from 'lucide-react';
import Link from 'next/link';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

const issue = {
  title: 'Waterlogging near 4th Cross Road',
  ward: 'Ward 7',
  status: 'In progress',
  reported: '2 hours ago',
  description:
    'Repeated pooling after evening rain has disrupted traffic and blocked pedestrian access for residents near the market area.',
  tags: ['Drainage', 'Public works', 'Urgent'],
  updates: [
    'Field team assigned and site inspection scheduled for today.',
    'Residents reported recurring flooding after 8pm and weekend traffic diversion has been requested.',
  ],
};

export default function IssueDetailsPage() {
  return (
    <PageShell
      title="Issue details"
      description="A detailed view of the selected civic grievance and its context."
      actions={
        <Button variant="outline" size="sm" asChild className="gap-1.5">
          <Link href="/grievances">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to grievances
          </Link>
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={MessageSquareWarning}
              title={issue.title}
              description={`${issue.ward} • Reported ${issue.reported}`}
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-muted-foreground">{issue.description}</p>
            <div className="flex flex-wrap gap-2">
              {issue.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="rounded-xl border border-border/60 bg-background/70 p-4">
              <p className="text-sm font-medium text-foreground">Current status</p>
              <div className="mt-2 flex items-center gap-2">
                <Badge className="bg-primary-subtle text-primary">{issue.status}</Badge>
                <span className="text-sm text-muted-foreground">Priority escalated to public works</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Sparkles}
              title="Timeline"
              description="Recent updates"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            {issue.updates.map((update, index) => (
              <div key={update} className="flex gap-3">
                <div className="mt-1 rounded-full bg-primary-subtle p-2 text-primary">
                  {index === 0 ? <Clock3 className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
                </div>
                <p className="text-sm text-muted-foreground">{update}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
