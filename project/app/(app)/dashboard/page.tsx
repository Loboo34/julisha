'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Map as MapIcon,
  Flame,
  ListOrdered,
  Brain,
  Inbox,
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  CalendarRange,
  ArrowDownRight,
  ArrowUpRight,
} from 'lucide-react';

import { ConstituencyMapClient } from '@/components/dashboard/constituency-map-client';
import { IssueHeatmap } from '@/components/dashboard/issue-heatmap';
import { PriorityRankingTable } from '@/components/dashboard/priority-ranking-table';
import { GemmaInsightsPanel } from '@/components/dashboard/gemma-insights-panel';
import { RecentSubmissionsFeed } from '@/components/dashboard/recent-submissions-feed';
import { DashboardSectionHeader } from '@/components/dashboard/section-header';
import { TrendChart, CategoryChart, StatusDonut } from '@/components/dashboard/dashboard-charts';
import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { overviewStats } from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [selectedWard, setSelectedWard] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              MP Dashboard
            </h1>
            <Badge variant="secondary" className="gap-1 bg-primary-subtle py-0.5 text-2xs text-primary">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
              Live
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Bangalore Central constituency · 8 wards · Updated 2 min ago
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <CalendarRange className="h-3.5 w-3.5" />
            This week
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((stat, i) => {
          const Icon = stat.icon;
          const isPositive =
            (stat.trend === 'up' && stat.label !== 'Avg. response time') ||
            (stat.trend === 'down' && stat.label === 'Avg. response time');
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <Card className="group relative overflow-hidden transition-shadow duration-300 hover:shadow-raised">
                <CardContent className="flex items-start justify-between p-5">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-foreground">
                      {stat.label}
                    </span>
                    <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </span>
                    <span
                      className={cn(
                        'flex items-center gap-1 text-2xs font-medium',
                        isPositive ? 'text-success' : 'text-destructive'
                      )}
                    >
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {stat.delta} vs last week
                    </span>
                  </div>
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110',
                      stat.accent
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </section>

      {/* Map + Charts row */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Map — spans 2 cols */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <DashboardSectionHeader
              icon={MapIcon}
              title="Constituency map"
              description="Ward severity · click a marker for details"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[380px] w-full">
              <ConstituencyMapClient
                selectedWard={selectedWard}
                onSelectWard={(id) => setSelectedWard(id || null)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Status donut */}
        <Card>
          <CardHeader className="pb-2">
            <DashboardSectionHeader
              icon={PieChart}
              title="Status breakdown"
              description="1,284 total grievances"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <StatusDonut />
          </CardContent>
        </Card>
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <DashboardSectionHeader
              icon={TrendingUp}
              title="Weekly trend"
              description="Received vs resolved grievances"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <TrendChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <DashboardSectionHeader
              icon={BarChart3}
              title="By category"
              description="Grievance volume per category"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <CategoryChart />
          </CardContent>
        </Card>
      </section>

      {/* Heatmap + Insights row */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Heatmap — spans 2 cols */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={Flame}
              title="Issue heatmap"
              description="Grievance intensity across wards this week"
            />
          </CardHeader>
          <CardContent className="pt-0">
            <IssueHeatmap />
          </CardContent>
        </Card>

        {/* Gemma insights */}
        <Card>
          <CardHeader className="pb-2">
            <DashboardSectionHeader
              icon={Brain}
              title="AI insights"
              description="Gemma analysis"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <GemmaInsightsPanel />
          </CardContent>
        </Card>
      </section>

      {/* Priority table + Recent submissions */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Priority ranking — spans 2 cols */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <DashboardSectionHeader
              icon={ListOrdered}
              title="Priority ranking"
              description="AI-scored by urgency, reach & sentiment"
            />
          </CardHeader>
          <CardContent className="pt-0">
            <PriorityRankingTable />
          </CardContent>
        </Card>

        {/* Recent submissions */}
        <Card>
          <CardHeader className="pb-2">
            <DashboardSectionHeader
              icon={Inbox}
              title="Recent submissions"
              description="Latest from the Citizen Portal"
            />
          </CardHeader>
          <CardContent className="pt-2">
            <RecentSubmissionsFeed />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
