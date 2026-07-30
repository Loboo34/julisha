export interface Ward {
  id: string;
  name: string;
  zone: string;
}

export interface GrievanceCategory {
  id: string;
  label: string;
  icon: string;
}

export interface Language {
  code: string;
  label: string;
  nativeLabel: string;
}

export const wards: Ward[] = [
  { id: 'ward-01', name: 'Ward 1 — Central', zone: 'North' },
  { id: 'ward-03', name: 'Ward 3 — Riverside', zone: 'North' },
  { id: 'ward-07', name: 'Ward 7 — Lakeview', zone: 'East' },
  { id: 'ward-09', name: 'Ward 9 — Industrial', zone: 'East' },
  { id: 'ward-12', name: 'Ward 12 — Greenwood', zone: 'South' },
  { id: 'ward-14', name: 'Ward 14 — Harbour', zone: 'South' },
  { id: 'ward-18', name: 'Ward 18 — Hilltop', zone: 'West' },
  { id: 'ward-22', name: 'Ward 22 — Old Town', zone: 'West' },
];

export const categories: GrievanceCategory[] = [
  { id: 'water', label: 'Water supply', icon: 'Droplets' },
  { id: 'roads', label: 'Roads & traffic', icon: 'Construction' },
  { id: 'sanitation', label: 'Sanitation & waste', icon: 'Trash2' },
  { id: 'electricity', label: 'Electricity', icon: 'Zap' },
  { id: 'healthcare', label: 'Healthcare', icon: 'Stethoscope' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'safety', label: 'Public safety', icon: 'ShieldAlert' },
  { id: 'other', label: 'Other', icon: 'CircleDot' },
];

export const languages: Language[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili' },
  { code: 'ki', label: 'Kikuyu', nativeLabel: 'Gĩkũyũ' },
  { code: 'luo', label: 'Luo', nativeLabel: 'Dholuo' },
  { code: 'so', label: 'Somali', nativeLabel: 'Soomaali' },
  { code: 'am', label: 'Amharic', nativeLabel: 'አማርኛ' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
];

export interface PortalSubmission {
  id: string;
  category: string;
  subject: string;
  ward: string;
  language: string;
  anonymous: boolean;
  status: 'new' | 'acknowledged' | 'in-progress' | 'resolved';
  submittedAt: string;
}

export const recentSubmissions: PortalSubmission[] = [
  {
    id: 'GRV-2048',
    category: 'water',
    subject: 'No water supply for 3 days — Lakeview',
    ward: 'Ward 7 — Lakeview',
    language: 'en',
    anonymous: false,
    status: 'acknowledged',
    submittedAt: '2026-07-28T09:14:00Z',
  },
  {
    id: 'GRV-2051',
    category: 'roads',
    subject: 'Pothole causing accidents on NH-44 service road',
    ward: 'Ward 9 — Industrial',
    language: 'hi',
    anonymous: true,
    status: 'in-progress',
    submittedAt: '2026-07-29T14:20:00Z',
  },
  {
    id: 'GRV-2055',
    category: 'sanitation',
    subject: 'Garbage not collected for a week',
    ward: 'Ward 12 — Greenwood',
    language: 'ta',
    anonymous: false,
    status: 'new',
    submittedAt: '2026-07-30T08:02:00Z',
  },
];

export const statusMeta: Record<
  PortalSubmission['status'],
  { label: string; className: string }
> = {
  new: { label: 'New', className: 'bg-primary-subtle text-primary' },
  acknowledged: {
    label: 'Acknowledged',
    className: 'bg-info-subtle text-info',
  },
  'in-progress': {
    label: 'In progress',
    className: 'bg-warning-subtle text-warning',
  },
  resolved: { label: 'Resolved', className: 'bg-success-subtle text-success' },
};
