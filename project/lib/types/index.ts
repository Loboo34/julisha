import type { LucideIcon } from 'lucide-react';

export type NavItemKey =
  | 'dashboard'
  | 'constituents'
  | 'grievances'
  | 'analytics'
  | 'insights'
  | 'recommendations'
  | 'schemes'
  | 'communications'
  | 'reports'
  | 'settings'
  | 'profile';

export interface NavItem {
  key: NavItemKey;
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  badge?: number;
  disabled?: boolean;
}

export interface NavSection {
  id: string;
  label?: string;
  items: NavItem[];
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: string;
  constituency?: string;
}

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type GrievanceStatus =
  | 'new'
  | 'acknowledged'
  | 'in-progress'
  | 'resolved'
  | 'escalated';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
