'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Copy, RotateCcw, Search, Ticket } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function SuccessScreen({
  ticketId,
  onReset,
}: {
  ticketId: string;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyId = () => {
    navigator.clipboard?.writeText(ticketId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="mx-auto flex max-w-lg flex-col items-center gap-6 py-8 text-center"
    >
      {/* Animated check */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-success-subtle"
      >
        <CheckCircle2 className="h-10 w-10 text-success" strokeWidth={2.2} />
      </motion.div>

      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          Your grievance is on its way
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Our AI is analyzing your submission and will prioritize it within the
          constituency queue. Save your tracking ID to check status anytime.
        </p>
      </div>

      {/* Ticket card */}
      <Card className="w-full border-primary/20">
        <CardContent className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
              <Ticket className="h-5 w-5" />
            </span>
            <div className="flex flex-col items-start">
              <span className="text-2xs uppercase tracking-wider text-muted-foreground">
                Tracking ID
              </span>
              <span className="font-mono text-lg font-bold text-foreground">
                {ticketId}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={copyId}
            className="gap-1.5"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </CardContent>
      </Card>

      {/* What happens next */}
      <div className="flex w-full flex-col gap-3 text-left">
        <h3 className="text-sm font-semibold text-foreground">
          What happens next?
        </h3>
        <div className="flex flex-col gap-2.5">
          {[
            'Your grievance is analyzed and scored by our AI for urgency.',
            'It joins the priority queue visible to your constituency office.',
            'You\'ll receive status updates if you shared your phone number.',
          ].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
              className="flex items-start gap-2.5"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-2xs font-bold text-primary">
                {i + 1}
              </span>
              <span className="text-sm text-muted-foreground">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <Button asChild variant="outline" className="flex-1 gap-1.5">
          <Link href="/portal/track">
            <Search className="h-4 w-4" />
            Track a grievance
          </Link>
        </Button>
        <Button onClick={onReset} className="flex-1 gap-1.5">
          <RotateCcw className="h-4 w-4" />
          Submit another
        </Button>
      </div>
    </motion.div>
  );
}
