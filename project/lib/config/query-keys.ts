export const queryKeys = {
  constituents: ['constituents'] as const,
  constituent: (id: string) => ['constituents', id] as const,
  grievances: ['grievances'] as const,
  grievance: (id: string) => ['grievances', id] as const,
  insights: ['insights'] as const,
  schemes: ['schemes'] as const,
  reports: ['reports'] as const,
} as const;
