'use client';

import dynamic from 'next/dynamic';

const ConstituencyMapInner = dynamic(
  () =>
    import('@/components/dashboard/constituency-map').then(
      (mod) => mod.ConstituencyMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-muted">
        <div className="flex flex-col items-center gap-2">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
          <span className="text-xs text-muted-foreground">Loading map…</span>
        </div>
      </div>
    ),
  }
);

export function ConstituencyMapClient(props: {
  selectedWard: string | null;
  onSelectWard: (id: string) => void;
}) {
  return <ConstituencyMapInner {...props} />;
}
