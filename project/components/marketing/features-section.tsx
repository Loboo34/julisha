'use client';

import { motion } from 'framer-motion';
import {
  MessageSquareWarning,
  Landmark,
  Send,
  BarChart3,
  Users,
  ShieldCheck,
} from 'lucide-react';

import { SectionHeading } from '@/components/marketing/section-heading';
import { staggerContainer, staggerItem } from '@/lib/config/animations';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: MessageSquareWarning,
    title: 'AI grievance triage',
    description:
      'Gemma scores every incoming grievance by urgency, sentiment, and population reach — so the loudest problem is never drowned out by the noisiest one.',
    span: 'md:col-span-2',
  },
  {
    icon: Landmark,
    title: 'Scheme matching engine',
    description:
      'Automatically surfaces government schemes each constituent is eligible for, based on demographic and grievance context.',
    span: '',
  },
  {
    icon: Users,
    title: 'Constituent profiles',
    description:
      'A unified record per citizen — history, interactions, and resolved issues — so context is never lost between staff handoffs.',
    span: '',
  },
  {
    icon: Send,
    title: 'Multi-channel outreach',
    description:
      'Draft, schedule, and broadcast updates across SMS, email, and WhatsApp from one composer. AI helps tailor tone for each audience.',
    span: 'md:col-span-2',
  },
  {
    icon: BarChart3,
    title: 'Impact analytics',
    description:
      'Track resolution rates, response times, and constituent satisfaction with dashboards built for reporting — not data wrangling.',
    span: '',
  },
  {
    icon: ShieldCheck,
    title: 'Private by design',
    description:
      'On-device inference keeps sensitive citizen data in your infrastructure. No citizen input is sent to external APIs.',
    span: '',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-y border-border bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything a constituency office needs"
          description="A complete toolkit to listen, prioritize, act, and report — replacing a dozen disconnected tools with one workspace."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-floating',
                  feature.span
                )}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-subtle text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="relative font-display text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
