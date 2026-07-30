'use client';

import { motion } from 'framer-motion';
import { Brain, ListChecks, Megaphone } from 'lucide-react';

import { SectionHeading } from '@/components/marketing/section-heading';
import { staggerContainer, staggerItem } from '@/lib/config/animations';
import { cn } from '@/lib/utils';

const steps = [
  {
    icon: Brain,
    step: '01',
    title: 'Capture & analyze',
    description:
      'Citizen grievances, petitions, and feedback flow in from every channel. Gemma reads and categorizes them — extracting sentiment, urgency, and topic in real time.',
    accent: 'from-primary to-primary-muted',
  },
  {
    icon: ListChecks,
    step: '02',
    title: 'Prioritize intelligently',
    description:
      'A weighted scoring model ranks each issue by reach, severity, and recency. Your team sees a single priority queue instead of an overflowing inbox.',
    accent: 'from-info to-primary',
  },
  {
    icon: Megaphone,
    step: '03',
    title: 'Act & communicate',
    description:
      'Assign, resolve, and broadcast updates back to constituents. Closed-loop tracking keeps everyone informed and builds measurable trust.',
    accent: 'from-accent to-warning',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From noise to a plan in three steps"
          description="PriorityAI compresses the gap between citizen input and government action — without spreadsheets, manual triage, or guesswork."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {/* connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                variants={staggerItem}
                className="relative flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-raised"
              >
                <div className="relative">
                  <span
                    className={cn(
                      'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-primary-foreground shadow-glow',
                      step.accent
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background font-mono text-2xs font-bold text-muted-foreground">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
