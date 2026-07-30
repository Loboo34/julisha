import {
  LayoutDashboard,
  Users,
  MessageSquareWarning,
  Sparkles,
  Landmark,
  Send,
  FileBarChart,
  Settings,
  BarChart3,
  Lightbulb,
  UserCircle2,
} from 'lucide-react';
import type { NavSection } from '@/lib/types';

export const APP_NAME = 'PriorityAI';
export const APP_TAGLINE =
  'AI-powered constituency planning for civic leaders';

export const navSections: NavSection[] = [
  {
    id: 'core',
    label: 'Workspace',
    items: [
      {
        key: 'dashboard',
        label: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
        description: 'Overview of constituency priorities',
      },
      {
        key: 'constituents',
        label: 'Constituents',
        href: '/constituents',
        icon: Users,
        description: 'Citizen profiles and demographics',
        badge: 12,
      },
      {
        key: 'grievances',
        label: 'Grievances',
        href: '/grievances',
        icon: MessageSquareWarning,
        description: 'Track and triage citizen issues',
        badge: 7,
      },
    ],
  },
  {
    id: 'intelligence',
    label: 'AI Intelligence',
    items: [
      {
        key: 'analytics',
        label: 'Analytics',
        href: '/analytics',
        icon: BarChart3,
        description: 'Performance trends and civic signal health',
      },
      {
        key: 'insights',
        label: 'Insights',
        href: '/insights',
        icon: Sparkles,
        description: 'Gemma-powered priority analysis',
      },
      {
        key: 'recommendations',
        label: 'Recommendations',
        href: '/recommendations',
        icon: Lightbulb,
        description: 'AI-suggested next actions',
      },
      {
        key: 'schemes',
        label: 'Schemes',
        href: '/schemes',
        icon: Landmark,
        description: 'Government schemes & eligibility',
      },
      {
        key: 'communications',
        label: 'Communications',
        href: '/communications',
        icon: Send,
        description: 'Outreach and broadcasts',
      },
      {
        key: 'reports',
        label: 'Reports',
        href: '/reports',
        icon: FileBarChart,
        description: 'Performance and impact reports',
      },
    ],
  },
  {
    id: 'system',
    items: [
      {
        key: 'settings',
        label: 'Settings',
        href: '/settings',
        icon: Settings,
        description: 'Workspace preferences',
      },
      {
        key: 'profile',
        label: 'Profile',
        href: '/profile',
        icon: UserCircle2,
        description: 'Officer profile and engagement footprint',
      },
    ],
  },
];

export const flatNavItems = navSections.flatMap((s) => s.items);
