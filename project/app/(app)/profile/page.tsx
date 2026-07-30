'use client';

import { CalendarRange, Mail, MapPin, Phone, Sparkles, UserCircle2 } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

export default function ProfilePage() {
  return (
    <PageShell
      title="Profile"
      description="An overview of the officer profile, reach, and engagement footprint."
      actions={
        <Button variant="outline" size="sm" className="gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Sync activity
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={UserCircle2}
              title="Officer profile"
              description="Constituency leadership overview"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-2xl font-semibold text-foreground">Asha Reddy</p>
              <p className="text-sm text-muted-foreground">Constituency Officer • Bangalore Central</p>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>asha@priorityai.gov</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Ward 3, Bangalore Central</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Leadership</Badge>
              <Badge variant="secondary">Public coordination</Badge>
              <Badge variant="secondary">Community outreach</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={CalendarRange}
              title="Engagement footprint"
              description="Recent activity and participation"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border/60 bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Monthly community engagements</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">18</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Resolved grievances this month</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">142</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Priority score</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">91/100</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
