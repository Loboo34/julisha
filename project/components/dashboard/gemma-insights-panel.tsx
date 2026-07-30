'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  MapPin,
  Brain,
} from 'lucide-react';

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { gemmaInsights, type GemmaInsight } from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

const typeConfig: Record<
  GemmaInsight['type'],
  { icon: typeof AlertTriangle; label: string; accent: string; border: string }
> = {
  alert: {
    icon: AlertTriangle,
    label: 'Alert',
    accent: 'text-destructive',
    border: 'border-destructive/30',
  },
  trend: {
    icon: TrendingUp,
    label: 'Trend',
    accent: 'text-info',
    border: 'border-info/30',
  },
  opportunity: {
    icon: Lightbulb,
    label: 'Opportunity',
    accent: 'text-success',
    border: 'border-success/30',
  },
};

export function GemmaInsightsPanel() {
  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-r from-primary-subtle/60 to-transparent p-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-muted text-primary-foreground shadow-glow">
          <Brain className="h-5 w-5" />
        </span>
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              Gemma AI Insights
            </span>
            <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-2xs font-semibold text-success">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-success" />
              Live
            </span>
          </div>
          <span className="text-2xs text-muted-foreground">
            Analyzed 1,284 grievances · refreshed 4 min ago
          </span>
        </div>
      </div>

      {/* Insight cards */}
      <ScrollArea className="h-[360px] pr-4">
        <div className="flex flex-col gap-3">
          {gemmaInsights.map((insight, i) => {
            const cfg = typeConfig[insight.type];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Card className={cn('border-l-2 border-l-transparent', cfg.border)}>
                  <CardContent className="flex flex-col gap-3 p-4">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted',
                          cfg.accent
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-foreground">
                            {insight.title}
                          </h4>
                          <span
                            className={cn(
                              'shrink-0 rounded-full bg-muted px-2 py-0.5 text-2xs font-semibold',
                              cfg.accent
                            )}
                          >
                            {cfg.label}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {insight.body}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-border pt-2.5">
                      <div className="flex items-center gap-3">
                        {insight.ward && (
                          <span className="flex items-center gap-1 text-2xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {insight.ward}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-2xs text-muted-foreground">
                          <Sparkles className="h-3 w-3 text-primary" />
                          {insight.confidence}% confidence
                        </span>
                      </div>
                      {/* Confidence bar */}
                      <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className={cn(
                            'h-full rounded-full',
                            insight.confidence > 85
                              ? 'bg-success'
                              : insight.confidence > 75
                                ? 'bg-primary'
                                : 'bg-warning'
                          )}
                          initial={{ width: 0 }}
                          animate={{ width: `${insight.confidence}%` }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
