'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts';

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { trendData, categoryData, statusData } from '@/lib/queries/dashboard-data';

const trendConfig = {
  received: { label: 'Received', color: 'hsl(var(--chart-1))' },
  resolved: { label: 'Resolved', color: 'hsl(var(--chart-2))' },
} satisfies ChartConfig;

const categoryConfig = {
  count: { label: 'Grievances', color: 'hsl(var(--chart-1))' },
} satisfies ChartConfig;

const statusConfig = {
  'New': { label: 'New', color: 'hsl(var(--chart-1))' },
  'In progress': { label: 'In progress', color: 'hsl(var(--chart-3))' },
  'Acknowledged': { label: 'Acknowledged', color: 'hsl(var(--chart-4))' },
  'Resolved': { label: 'Resolved', color: 'hsl(var(--chart-2))' },
} satisfies ChartConfig;

export function TrendChart() {
  return (
    <ChartContainer config={trendConfig} className="h-[220px] w-full">
      <AreaChart data={trendData} margin={{ left: 4, right: 12, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id="fillReceived" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="fillResolved" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.5} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={11}
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={4} fontSize={11} width={32} />
        <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
        <Area
          type="monotone"
          dataKey="received"
          stroke="hsl(var(--chart-1))"
          strokeWidth={2}
          fill="url(#fillReceived)"
        />
        <Area
          type="monotone"
          dataKey="resolved"
          stroke="hsl(var(--chart-2))"
          strokeWidth={2}
          fill="url(#fillResolved)"
        />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  );
}

export function CategoryChart() {
  return (
    <ChartContainer config={categoryConfig} className="h-[220px] w-full">
      <BarChart
        data={categoryData}
        layout="vertical"
        margin={{ left: 8, right: 12, top: 0, bottom: 0 }}
      >
        <CartesianGrid horizontal={false} stroke="hsl(var(--border))" strokeOpacity={0.5} />
        <XAxis type="number" tickLine={false} axisLine={false} tickMargin={4} fontSize={11} />
        <YAxis
          type="category"
          dataKey="category"
          tickLine={false}
          axisLine={false}
          width={72}
          fontSize={11}
        />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={16}>
          {categoryData.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

export function StatusDonut() {
  return (
    <ChartContainer config={statusConfig} className="mx-auto h-[220px] w-full">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent indicator="dot" hideLabel />} />
        <Pie
          data={statusData}
          dataKey="value"
          nameKey="name"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={3}
          strokeWidth={0}
        >
          {statusData.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="name" />} />
      </PieChart>
    </ChartContainer>
  );
}
