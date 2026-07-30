import {
  Droplets,
  Construction,
  Trash2,
  Zap,
  Stethoscope,
  GraduationCap,
  ShieldAlert,
  CircleDot,
  type LucideIcon,
} from 'lucide-react';

export interface OverviewStat {
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  accent: string;
}

export const overviewStats: OverviewStat[] = [
  {
    label: 'Open grievances',
    value: '1,284',
    delta: '+12%',
    trend: 'up',
    icon: Droplets,
    accent: 'bg-primary-subtle text-primary',
  },
  {
    label: 'Resolved this month',
    value: '938',
    delta: '+18.2%',
    trend: 'up',
    icon: Stethoscope,
    accent: 'bg-success-subtle text-success',
  },
  {
    label: 'Avg. response time',
    value: '2.4h',
    delta: '-31%',
    trend: 'down',
    icon: Zap,
    accent: 'bg-info-subtle text-info',
  },
  {
    label: 'Constituent satisfaction',
    value: '4.6/5',
    delta: '+0.3',
    trend: 'up',
    icon: GraduationCap,
    accent: 'bg-accent/20 text-accent-foreground',
  },
];

export interface WardMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
  openIssues: number;
  resolved: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export const wardMarkers: WardMarker[] = [
  { id: 'ward-01', name: 'Ward 1 — Central', lat: 12.975, lng: 77.595, openIssues: 142, resolved: 98, severity: 'high' },
  { id: 'ward-03', name: 'Ward 3 — Riverside', lat: 12.985, lng: 77.610, openIssues: 87, resolved: 65, severity: 'medium' },
  { id: 'ward-07', name: 'Ward 7 — Lakeview', lat: 12.960, lng: 77.585, openIssues: 214, resolved: 120, severity: 'critical' },
  { id: 'ward-09', name: 'Ward 9 — Industrial', lat: 12.950, lng: 77.615, openIssues: 96, resolved: 78, severity: 'medium' },
  { id: 'ward-12', name: 'Ward 12 — Greenwood', lat: 12.968, lng: 77.625, openIssues: 58, resolved: 44, severity: 'low' },
  { id: 'ward-14', name: 'Ward 14 — Harbour', lat: 12.955, lng: 77.575, openIssues: 171, resolved: 95, severity: 'high' },
  { id: 'ward-18', name: 'Ward 18 — Hilltop', lat: 12.978, lng: 77.568, openIssues: 44, resolved: 38, severity: 'low' },
  { id: 'ward-22', name: 'Ward 22 — Old Town', lat: 12.945, lng: 77.600, openIssues: 132, resolved: 70, severity: 'high' },
];

export interface HeatmapCell {
  ward: string;
  wardId: string;
  values: number[]; // 7 days
}

export const heatmapData: HeatmapCell[] = wardMarkers.map((w) => ({
  ward: w.name.replace('Ward ', 'W'),
  wardId: w.id,
  values: Array.from({ length: 7 }, (_, i) => {
    const base = w.openIssues / 7;
    const variance = Math.sin((i + w.lat) * 3) * 6;
    return Math.max(2, Math.round(base + variance));
  }),
}));

export const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export interface PriorityIssue {
  id: string;
  subject: string;
  category: string;
  ward: string;
  score: number;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  reach: number;
  sentiment: number;
  age: string;
  status: 'new' | 'acknowledged' | 'in-progress';
}

export const priorityIssues: PriorityIssue[] = [
  {
    id: 'GRV-2048',
    subject: 'Water supply disruption — Lakeview sector 3',
    category: 'Water supply',
    ward: 'Ward 7',
    score: 94,
    urgency: 'critical',
    reach: 4200,
    sentiment: -78,
    age: '2h ago',
    status: 'new',
  },
  {
    id: 'GRV-2051',
    subject: 'Pothole causing accidents on NH-44 service road',
    category: 'Roads & traffic',
    ward: 'Ward 9',
    score: 88,
    urgency: 'high',
    reach: 2800,
    sentiment: -62,
    age: '5h ago',
    status: 'acknowledged',
  },
  {
    id: 'GRV-2039',
    subject: 'Transformer failure — Harbour ward outages',
    category: 'Electricity',
    ward: 'Ward 14',
    score: 85,
    urgency: 'high',
    reach: 3100,
    sentiment: -70,
    age: '8h ago',
    status: 'in-progress',
  },
  {
    id: 'GRV-2055',
    subject: 'Garbage not collected — Greenwood block 4',
    category: 'Sanitation & waste',
    ward: 'Ward 12',
    score: 71,
    urgency: 'medium',
    reach: 980,
    sentiment: -45,
    age: '1d ago',
    status: 'new',
  },
  {
    id: 'GRV-2031',
    subject: 'School infrastructure audit — 12 govt schools',
    category: 'Education',
    ward: 'Ward 1',
    score: 63,
    urgency: 'medium',
    reach: 1500,
    sentiment: -30,
    age: '2d ago',
    status: 'acknowledged',
  },
  {
    id: 'GRV-2025',
    subject: 'Streetlight outages — Old Town main road',
    category: 'Public safety',
    ward: 'Ward 22',
    score: 58,
    urgency: 'low',
    reach: 620,
    sentiment: -22,
    age: '3d ago',
    status: 'in-progress',
  },
];

export interface TrendPoint {
  day: string;
  received: number;
  resolved: number;
}

export const trendData: TrendPoint[] = [
  { day: 'Mon', received: 182, resolved: 140 },
  { day: 'Tue', received: 215, resolved: 168 },
  { day: 'Wed', received: 198, resolved: 175 },
  { day: 'Thu', received: 240, resolved: 192 },
  { day: 'Fri', received: 268, resolved: 218 },
  { day: 'Sat', received: 156, resolved: 130 },
  { day: 'Sun', received: 125, resolved: 98 },
];

export interface CategoryDatum {
  category: string;
  count: number;
  fill: string;
}

export const categoryData: CategoryDatum[] = [
  { category: 'Water', count: 342, fill: 'hsl(var(--chart-1))' },
  { category: 'Roads', count: 268, fill: 'hsl(var(--chart-3))' },
  { category: 'Sanitation', count: 215, fill: 'hsl(var(--chart-2))' },
  { category: 'Electricity', count: 188, fill: 'hsl(var(--chart-4))' },
  { category: 'Healthcare', count: 142, fill: 'hsl(var(--chart-5))' },
  { category: 'Education', count: 89, fill: 'hsl(var(--chart-1))' },
  { category: 'Safety', count: 64, fill: 'hsl(var(--chart-3))' },
];

export interface StatusDatum {
  name: string;
  value: number;
  fill: string;
}

export const statusData: StatusDatum[] = [
  { name: 'New', value: 342, fill: 'hsl(var(--chart-1))' },
  { name: 'In progress', value: 528, fill: 'hsl(var(--chart-3))' },
  { name: 'Acknowledged', value: 214, fill: 'hsl(var(--chart-4))' },
  { name: 'Resolved', value: 200, fill: 'hsl(var(--chart-2))' },
];

export interface GemmaInsight {
  id: string;
  title: string;
  body: string;
  type: 'alert' | 'opportunity' | 'trend';
  confidence: number;
  ward?: string;
}

export const gemmaInsights: GemmaInsight[] = [
  {
    id: 'ins-1',
    title: 'Water infrastructure cluster detected',
    body: 'Gemma identified a spatial cluster of 47 water-related grievances around Ward 7 — Lakeview, correlated with the July 26 supply disruption. Root cause is likely a single pipeline fault affecting ~4,200 residents.',
    type: 'alert',
    confidence: 92,
    ward: 'Ward 7',
  },
  {
    id: 'ins-2',
    title: 'Resolution velocity improving',
    body: 'Average resolution time dropped 31% this week. The triage automation is routing electricity grievances 2.1x faster than manual assignment last month.',
    type: 'trend',
    confidence: 87,
  },
  {
    id: 'ins-3',
    title: 'Untapped scheme eligibility',
    body: '142 constituents in Ward 14 match criteria for the urban housing scheme but have not applied. A targeted outreach campaign could yield high enrollment.',
    type: 'opportunity',
    confidence: 78,
    ward: 'Ward 14',
  },
  {
    id: 'ins-4',
    title: 'Sentiment deteriorating in Old Town',
    body: 'Negative sentiment in Ward 22 rose 18% over 5 days, driven by streetlight outages. Recommend prioritizing GRV-2025 to prevent escalation.',
    type: 'alert',
    confidence: 81,
    ward: 'Ward 22',
  },
];

export interface RecentSubmission {
  id: string;
  subject: string;
  category: string;
  ward: string;
  language: string;
  anonymous: boolean;
  status: 'new' | 'acknowledged' | 'in-progress' | 'resolved';
  submittedAt: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export const recentSubmissions: RecentSubmission[] = [
  {
    id: 'GRV-2061',
    subject: 'Drainage overflow near Lakeview park',
    category: 'Sanitation & waste',
    ward: 'Ward 7',
    language: 'EN',
    anonymous: false,
    status: 'new',
    submittedAt: '4 min ago',
    priority: 'urgent',
  },
  {
    id: 'GRV-2060',
    subject: 'Broken streetlight — 5th cross, Harbour',
    category: 'Public safety',
    ward: 'Ward 14',
    language: 'HI',
    anonymous: true,
    status: 'new',
    submittedAt: '22 min ago',
    priority: 'medium',
  },
  {
    id: 'GRV-2059',
    subject: 'School roof leaking during monsoon',
    category: 'Education',
    ward: 'Ward 1',
    language: 'TA',
    anonymous: false,
    status: 'acknowledged',
    submittedAt: '1h ago',
    priority: 'high',
  },
  {
    id: 'GRV-2058',
    subject: 'Illegal dumping behind Industrial block 2',
    category: 'Sanitation & waste',
    ward: 'Ward 9',
    language: 'KN',
    anonymous: true,
    status: 'in-progress',
    submittedAt: '2h ago',
    priority: 'medium',
  },
  {
    id: 'GRV-2057',
    subject: 'Power fluctuation damaging appliances',
    category: 'Electricity',
    ward: 'Ward 22',
    language: 'BN',
    anonymous: false,
    status: 'new',
    submittedAt: '3h ago',
    priority: 'high',
  },
  {
    id: 'GRV-2056',
    subject: 'Bus route irregularity — Route 14',
    category: 'Roads & traffic',
    ward: 'Ward 12',
    language: 'MR',
    anonymous: false,
    status: 'resolved',
    submittedAt: '4h ago',
    priority: 'low',
  },
];

export const statusBadgeClass: Record<string, string> = {
  new: 'bg-primary-subtle text-primary',
  acknowledged: 'bg-info-subtle text-info',
  'in-progress': 'bg-warning-subtle text-warning',
  resolved: 'bg-success-subtle text-success',
};

export const urgencyBadgeClass: Record<string, string> = {
  critical: 'bg-destructive-subtle text-destructive',
  high: 'bg-warning-subtle text-warning',
  medium: 'bg-info-subtle text-info',
  low: 'bg-muted text-muted-foreground',
};

export const priorityBadgeClass: Record<string, string> = {
  urgent: 'bg-destructive-subtle text-destructive',
  high: 'bg-warning-subtle text-warning',
  medium: 'bg-info-subtle text-info',
  low: 'bg-muted text-muted-foreground',
};
