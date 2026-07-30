'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

import { DashboardMockup } from '@/components/marketing/dashboard-mockup';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
} from '@/lib/config/animations';

const logos = ['Civic Admin', 'Metro Council', 'District 9', 'Panchayat OS', 'City Hub'];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={staggerItem}>
            <Badge
              variant="secondary"
              className="mb-6 gap-1.5 border-primary/20 bg-primary-subtle py-1 pl-2 pr-3 text-primary"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Built with Google Gemma
            </Badge>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Constituency planning,
            <br />
            <span className="text-gradient">prioritized by AI.</span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            PriorityAI turns thousands of citizen voices into a clear, ranked
            action plan. Triage grievances, match schemes, and broadcast
            updates — all from one workspace powered by on-device AI.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button asChild size="lg" className="gap-2">
              <Link href="/dashboard">
                Open the dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="#how-it-works">
                <Play className="h-4 w-4" />
                See how it works
              </Link>
            </Button>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="mt-4 text-xs text-muted-foreground"
          >
            No credit card required. Free for civic use.
          </motion.p>
        </motion.div>

        {/* Product visual */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-5xl [perspective:2000px]"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-b from-primary/10 to-transparent blur-2xl" />
          <DashboardMockup className="mx-auto" />
        </motion.div>

        {/* Trust bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70">
            Trusted by forward-thinking civic teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {logos.map((logo) => (
              <span
                key={logo}
                className="font-display text-sm font-semibold text-muted-foreground/60"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
