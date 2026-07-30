'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

import { SectionHeading } from '@/components/marketing/section-heading';
import { staggerContainer, staggerItem } from '@/lib/config/animations';

const metrics = [
  {
    value: 48200,
    suffix: '+',
    label: 'Constituents reached',
    sublabel: 'across 14 wards',
  },
  {
    value: 1284,
    suffix: '',
    label: 'Grievances triaged',
    sublabel: 'this quarter',
    format: 'comma',
  },
  {
    value: 73,
    suffix: '%',
    label: 'Resolution rate',
    sublabel: '+5.1% vs last Q',
  },
  {
    value: 3.2,
    suffix: 'x',
    label: 'Faster response',
    sublabel: 'vs manual triage',
    decimals: 1,
  },
];

function CountUp({
  value,
  decimals = 0,
  format = 'plain',
}: {
  value: number;
  decimals?: number;
  format?: 'plain' | 'comma';
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const formatted =
    format === 'comma'
      ? Math.round(display).toLocaleString('en-US')
      : display.toFixed(decimals);

  return <span ref={ref}>{formatted}</span>;
}

export function StatisticsSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="By the numbers"
          title="Real impact, measurable outcomes"
          description="PriorityAI is built to move the metrics that matter — speed, reach, and trust between citizens and their representatives."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={staggerItem}
              className="relative flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-raised md:items-start md:text-left"
            >
              <span className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                <CountUp
                  value={metric.value}
                  decimals={metric.decimals ?? 0}
                  format={metric.format as 'plain' | 'comma'}
                />
                <span className="text-primary">{metric.suffix}</span>
              </span>
              <span className="mt-2 text-sm font-medium text-foreground">
                {metric.label}
              </span>
              <span className="mt-0.5 text-xs text-muted-foreground">
                {metric.sublabel}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
