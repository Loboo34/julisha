'use client';

import { motion } from 'framer-motion';
import { heatmapData, heatmapDays, type HeatmapCell } from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

function heatColor(value: number, max: number): string {
  const ratio = value / max;
  if (ratio > 0.75) return 'bg-destructive/80 text-destructive-foreground';
  if (ratio > 0.5) return 'bg-warning/70 text-warning-foreground';
  if (ratio > 0.3) return 'bg-primary/50 text-primary-foreground';
  return 'bg-primary/20 text-foreground';
}

export function IssueHeatmap() {
  const allValues = heatmapData.flatMap((d) => d.values);
  const max = Math.max(...allValues);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Grievance intensity by ward and day
        </p>
        <div className="flex items-center gap-1.5">
          <span className="text-2xs text-muted-foreground">Low</span>
          <div className="flex gap-0.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary/20" />
            <span className="h-2.5 w-2.5 rounded-sm bg-primary/50" />
            <span className="h-2.5 w-2.5 rounded-sm bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-sm bg-destructive/80" />
          </div>
          <span className="text-2xs text-muted-foreground">High</span>
        </div>
      </div>

      {/* Grid */}
      <div className="flex flex-col gap-1">
        {/* Day headers */}
        <div className="flex gap-1 pl-14">
          {heatmapDays.map((day) => (
            <div
              key={day}
              className="flex flex-1 items-center justify-center text-2xs font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Rows */}
        {heatmapData.map((cell: HeatmapCell, rowIdx) => (
          <motion.div
            key={cell.wardId}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: rowIdx * 0.05, duration: 0.3 }}
            className="flex items-center gap-1"
          >
            <span className="w-12 shrink-0 text-right text-2xs font-medium text-muted-foreground">
              {cell.ward}
            </span>
            {cell.values.map((v, i) => (
              <div
                key={i}
                className={cn(
                  'group relative flex flex-1 items-center justify-center rounded-sm py-2 text-2xs font-semibold transition-transform duration-200 hover:scale-110 hover:ring-2 hover:ring-ring/40',
                  heatColor(v, max)
                )}
                title={`${cell.ward} · ${heatmapDays[i]}: ${v} issues`}
              >
                {v}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
