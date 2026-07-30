'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareWarning, Sparkles, ShieldCheck, Clock } from 'lucide-react';

import { GrievanceForm } from '@/components/portal/grievance-form';
import { SuccessScreen } from '@/components/portal/success-screen';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const trustBadges = [
  { icon: ShieldCheck, label: 'Private by design' },
  { icon: Sparkles, label: 'AI prioritized' },
  { icon: Clock, label: 'Track anytime' },
];

export default function PortalSubmitPage() {
  const [ticketId, setTicketId] = useState<string | null>(null);

  if (ticketId) {
    return (
      <SuccessScreen
        ticketId={ticketId}
        onReset={() => setTicketId(null)}
      />
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4"
      >
        <Badge
          variant="secondary"
          className="w-fit gap-1.5 border-primary/20 bg-primary-subtle py-1 pl-2 pr-3 text-primary"
        >
          <MessageSquareWarning className="h-3.5 w-3.5" />
          Citizen Grievance Portal
        </Badge>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Report an issue in your constituency
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          Tell us what&apos;s wrong and where. Our AI ranks your grievance by
          urgency so the right team acts on it fast. It takes about two minutes.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <span
                key={badge.label}
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
              >
                <Icon className="h-4 w-4 text-primary" />
                {badge.label}
              </span>
            );
          })}
        </div>
      </motion.div>

      {/* Form card */}
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/30">
          <CardTitle className="text-lg">New grievance</CardTitle>
          <CardDescription>
            Complete all four steps. You can submit anonymously if you prefer.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <GrievanceForm onComplete={setTicketId} />
        </CardContent>
      </Card>
    </div>
  );
}
