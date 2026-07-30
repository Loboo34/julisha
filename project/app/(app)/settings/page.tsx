'use client';

import { BellRing, ShieldCheck, UserCircle2 } from 'lucide-react';

import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';

export default function SettingsPage() {
  return (
    <PageShell
      title="Settings"
      description="Configure workspace preferences, alerts, and access controls."
      actions={
        <Button variant="outline" size="sm">
          Save changes
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={UserCircle2}
              title="Profile preferences"
              description="Manage your workspace details"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="Asha Reddy" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" defaultValue="Constituency Officer" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" defaultValue="asha@priorityai.gov" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={BellRing}
              title="Alerts & security"
              description="Choose your notification preferences"
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border/60 bg-background/70 p-3">
              <div>
                <p className="font-medium text-foreground">Escalation alerts</p>
                <p className="text-sm text-muted-foreground">Get notified when urgent grievances spike</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/60 bg-background/70 p-3">
              <div>
                <p className="font-medium text-foreground">Daily digest</p>
                <p className="text-sm text-muted-foreground">Receive a morning summary of local activity</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 p-3">
              <ShieldCheck className="h-4 w-4 text-success" />
              <span className="text-sm text-foreground">Two-factor authentication is enabled</span>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="pb-3">
          <DashboardSectionHeader
            icon={ShieldCheck}
            title="Access overview"
            description="Current workspace permissions"
          />
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Badge variant="secondary">Admin access</Badge>
          <Badge variant="secondary">Reports export</Badge>
          <Badge variant="secondary">AI recommendations</Badge>
          <Badge variant="secondary">Citizen portal management</Badge>
        </CardContent>
      </Card>
    </PageShell>
  );
}
