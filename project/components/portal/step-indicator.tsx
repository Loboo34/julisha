'use client';

import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

import type { FormStep } from '@/lib/queries/portal-schema';
import { cn } from '@/lib/utils';

const steps: { id: FormStep; label: string; hint: string }[] = [
  { id: 'details', label: 'Details', hint: 'What & how' },
  { id: 'evidence', label: 'Evidence', hint: 'Photos & voice' },
  { id: 'location', label: 'Location', hint: 'Where & who' },
  { id: 'review', label: 'Review', hint: 'Confirm & submit' },
];

export function StepIndicator({
  current,
  completed,
}: {
  current: FormStep;
  completed: FormStep[];
}) {
  const currentIndex = steps.findIndex((s) => s.id === current);

  return (
    <nav aria-label="Form progress" className="flex flex-col gap-2">
      <ol className="flex items-center gap-2">
        {steps.map((step, i) => {
          const isComplete = completed.includes(step.id);
          const isCurrent = step.id === current;
          const isLast = i === steps.length - 1;

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300',
                    isComplete
                      ? 'border-primary bg-primary text-primary-foreground'
                      : isCurrent
                        ? 'border-primary text-primary ring-4 ring-primary/15'
                        : 'border-border bg-background text-muted-foreground'
                  )}
                >
                  {isComplete ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <div className="hidden flex-col leading-none sm:flex">
                  <span
                    className={cn(
                      'text-xs font-semibold',
                      isCurrent || isComplete
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    )}
                  >
                    {step.label}
                  </span>
                  <span className="text-2xs text-muted-foreground/70">
                    {step.hint}
                  </span>
                </div>
              </div>
              {!isLast && (
                <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-primary"
                    initial={{ width: 0 }}
                    animate={{
                      width: isComplete ? '100%' : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="sm:hidden">
        <span className="text-sm font-semibold text-foreground">
          Step {currentIndex + 1} of {steps.length}: {steps[currentIndex]?.label}
        </span>
      </div>
    </nav>
  );
}
