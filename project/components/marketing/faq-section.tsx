'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { SectionHeading } from '@/components/marketing/section-heading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { staggerContainer, staggerItem } from '@/lib/config/animations';

const faqs = [
  {
    question: 'What is Google Gemma and why does it matter for civic data?',
    answer:
      'Gemma is a family of lightweight, open language models from Google. PriorityAI runs Gemma locally so sensitive citizen grievances are analyzed on your own infrastructure — no citizen input is sent to external APIs. That matters when you handle personally identifiable complaints.',
  },
  {
    question: 'Do we need a data science team to use PriorityAI?',
    answer:
      'No. PriorityAI is designed for elected representatives and their office staff, not engineers. The AI ranking, scheme matching, and outreach drafting all run behind a familiar dashboard — you work with priorities and people, not models and prompts.',
  },
  {
    question: 'Where does citizen data come from?',
    answer:
      'PriorityAI connects to the channels your office already uses — email, SMS, WhatsApp, web forms, and public social mentions. Grievances from every source land in a single triage queue, normalized and tagged automatically.',
  },
  {
    question: 'Is PriorityAI only for large constituencies?',
    answer:
      'No. The priority-scoring model scales from a single ward to an entire district. Smaller offices benefit most because the AI compresses hours of manual triage into a ranked list you can act on in minutes.',
  },
  {
    question: 'How does PriorityAI stay accountable?',
    answer:
      'Every AI-ranked decision is explainable — each score shows the factors that drove it (urgency, reach, sentiment). Constituents and oversight committees can see why an issue was prioritized, keeping the process transparent rather than a black box.',
  },
  {
    question: 'Can we customize what gets prioritized?',
    answer:
      'Yes. Your office sets weights for urgency, population reach, and recency. A water outage affecting a hospital ward can outweigh a routine road complaint, and those rules are adjustable per department or campaign.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you might want to know before bringing PriorityAI into your constituency office."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="flex flex-col">
            {faqs.map((faq, i) => (
              <motion.div key={faq.question} variants={staggerItem}>
                <AccordionItem
                  value={`item-${i}`}
                  className="border-border last:border-b-0"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-8 text-center"
        >
          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
            Still have questions?
          </h3>
          <p className="max-w-md text-sm text-muted-foreground">
            Explore the live dashboard or reach out — we will walk you through
            how PriorityAI fits your constituency.
          </p>
          <Button asChild className="gap-2">
            <Link href="/dashboard">
              Explore the dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
