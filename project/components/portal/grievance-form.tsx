'use client';

import { useState } from 'react';
import { useForm, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Send,
  CheckCircle2,
  Eye,
  EyeOff,
  ShieldQuestion,
  Sparkles,
} from 'lucide-react';

import { CategoryPickerField } from '@/components/portal/category-picker-field';
import { GpsSelectorField, type GpsValue } from '@/components/portal/gps-selector-field';
import { ImageUploadField, type UploadedImage } from '@/components/portal/image-upload-field';
import { LanguageSelectorField } from '@/components/portal/language-selector-field';
import { StepIndicator } from '@/components/portal/step-indicator';
import { VoiceRecorderField } from '@/components/portal/voice-recorder-field';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  categories,
  wards,
} from '@/lib/queries/portal-data';
import {
  grievanceDefaultValues,
  grievanceSchema,
  type FormStep,
  type GrievanceFormValues,
} from '@/lib/queries/portal-schema';
import { cn } from '@/lib/utils';

const stepOrder: FormStep[] = ['details', 'evidence', 'location', 'review'];
const stepFields: Record<FormStep, (keyof GrievanceFormValues)[]> = {
  details: ['category', 'subject', 'description', 'language'],
  evidence: ['voiceClipName', 'images'],
  location: ['gps', 'ward'],
  review: ['anonymous', 'name', 'phone'],
};

export function GrievanceForm({ onComplete }: { onComplete: (ticket: string) => void }) {
  const [step, setStep] = useState<FormStep>('details');
  const [completed, setCompleted] = useState<FormStep[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<GrievanceFormValues>({
    resolver: zodResolver(grievanceSchema),
    defaultValues: grievanceDefaultValues as GrievanceFormValues,
    mode: 'onChange',
  });

  const stepIndex = stepOrder.indexOf(step);
  const progress = ((stepIndex + 1) / stepOrder.length) * 100;

  const validateStep = async (target: FormStep) => {
    const fields = stepFields[target];
    const result = await form.trigger(fields as unknown as (keyof GrievanceFormValues)[]);
    return result;
  };

  const next = async () => {
    const valid = await validateStep(step);
    if (!valid) return;
    if (!completed.includes(step)) setCompleted((c) => [...c, step]);
    const nextStep = stepOrder[stepIndex + 1];
    if (nextStep) {
      setStep(nextStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const back = () => {
    const prevStep = stepOrder[stepIndex - 1];
    if (prevStep) {
      setStep(prevStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const submit = async (values: GrievanceFormValues) => {
    setSubmitting(true);
    // Mock submission — simulate network latency
    await new Promise((r) => setTimeout(r, 1400));
    const ticketId = `GRV-${Math.floor(2000 + Math.random() * 800)}`;
    const submissionPayload = {
      ...values,
      voiceRecording: values.voiceRecording
        ? {
            blob: values.voiceRecording.blob,
            mimeType: values.voiceRecording.mimeType,
            duration: values.voiceRecording.duration,
            fileName: values.voiceRecording.fileName,
            fileSize: values.voiceRecording.fileSize,
          }
        : undefined,
    };
    // eslint-disable-next-line no-console
    console.log('Grievance submitted (mock):', submissionPayload, ticketId);
    setSubmitting(false);
    onComplete(ticketId);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Progress + step indicator */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            Submission progress
          </span>
          <span className="font-mono text-sm font-semibold text-primary">
            {Math.round(progress)}%
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
        <StepIndicator current={step} completed={completed} />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(submit)} className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {step === 'details' && (
              <StepPanel key="details">
                <StepHeader
                  title="Tell us what happened"
                  description="Pick a category, write a short summary, and add details in your own words."
                />
                <div className="flex flex-col gap-6">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <CategoryPickerField
                            value={field.value as string}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. No water supply for 3 days"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          A short headline for your grievance.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the issue in detail — when it started, who is affected, and what you've tried so far."
                            className="min-h-[120px] resize-y"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          {field.value?.length ?? 0} / 2000 characters
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred language</FormLabel>
                        <FormControl>
                          <LanguageSelectorField
                            value={field.value as string}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </StepPanel>
            )}

            {step === 'evidence' && (
              <StepPanel key="evidence">
                <StepHeader
                  title="Add supporting evidence"
                  description="Photos and voice notes help our team verify and act on your grievance faster."
                />
                <div className="flex flex-col gap-6">
                  <FormField
                    control={form.control}
                    name="images"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Photos (optional)</FormLabel>
                        <FormControl>
                          <ImageUploadField
                            value={field.value as UploadedImage[]}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="voiceClipName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Voice note (optional)</FormLabel>
                        <FormControl>
                          <VoiceRecorderField
                            value={field.value as string | undefined}
                            onChange={field.onChange}
                            onRecordingChange={(recording) =>
                              form.setValue('voiceRecording', recording)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </StepPanel>
            )}

            {step === 'location' && (
              <StepPanel key="location">
                <StepHeader
                  title="Where is this happening?"
                  description="Pin the location on the map and select your ward so we route this to the right team."
                />
                <div className="flex flex-col gap-6">
                  <FormField
                    control={form.control}
                    name="gps"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                          <GpsSelectorField
                            value={field.value as GpsValue | null}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ward"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ward</FormLabel>
                        <Select
                          value={field.value as string}
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your ward" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {['North', 'East', 'South', 'West'].map((zone) => (
                              <SelectGroup key={zone}>
                                <SelectLabel>{zone} Zone</SelectLabel>
                                {wards
                                  .filter((w) => w.zone === zone)
                                  .map((w) => (
                                    <SelectItem key={w.id} value={w.id}>
                                      {w.name}
                                    </SelectItem>
                                  ))}
                              </SelectGroup>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Don&apos;t know your ward? Check your voter ID or
                          ask a local office.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </StepPanel>
            )}

            {step === 'review' && (
              <StepPanel key="review">
                <StepHeader
                  title="Review & submit"
                  description="Check the details below. You can submit anonymously if you prefer."
                />
                <div className="flex flex-col gap-6">
                  <ReviewSummary />

                  <FormField
                    control={form.control}
                    name="anonymous"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex flex-row items-start gap-3 rounded-xl border border-border bg-surface p-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="mt-0.5"
                            />
                          </FormControl>
                          <div className="flex flex-col gap-1">
                            <FormLabel className="flex items-center gap-1.5 text-sm font-medium">
                              <ShieldQuestion className="h-4 w-4 text-primary" />
                              Submit anonymously
                            </FormLabel>
                            <FormDescription>
                              Your name and phone number will not be shared with
                              the constituency office. You won&apos;t receive
                              status updates.
                            </FormDescription>
                          </div>
                        </div>
                      </FormItem>
                    )}
                  />

                  <AnimatePresence>
                    {!form.watch('anonymous') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid gap-4 overflow-hidden sm:grid-cols-2"
                      >
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Full name"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone number</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="10-digit mobile number"
                                  inputMode="tel"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription>
                                For status updates via SMS.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-subtle/50 p-4">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Once submitted, our AI will analyze and prioritize your
                      grievance. You&apos;ll receive a tracking ID to check
                      status anytime.
                    </p>
                  </div>
                </div>
              </StepPanel>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={back}
              disabled={stepIndex === 0}
              className="gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {step !== 'review' ? (
              <Button type="button" onClick={next} className="gap-1.5">
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={submitting} className="gap-1.5">
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit grievance
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}

function StepPanel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-6"
    >
      {children}
    </motion.div>
  );
}

function StepHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function ReviewSummary() {
  const { getValues } = useFormContext<GrievanceFormValues>();
  const values = getValues();
  const category = categories.find((c) => c.id === values.category);
  const ward = wards.find((w) => w.id === values.ward);

  const rows = [
    {
      label: 'Category',
      value: category?.label ?? '—',
      step: 'details' as FormStep,
    },
    {
      label: 'Subject',
      value: values.subject || '—',
      step: 'details' as FormStep,
    },
    {
      label: 'Description',
      value:
        values.description?.length > 80
          ? `${values.description.slice(0, 80)}…`
          : values.description || '—',
      step: 'details' as FormStep,
    },
    {
      label: 'Language',
      value: values.language || '—',
      step: 'details' as FormStep,
    },
    {
      label: 'Photos',
      value: values.images?.length
        ? `${values.images.length} attached`
        : 'None',
      step: 'evidence' as FormStep,
    },
    {
      label: 'Voice note',
      value: values.voiceRecording
        ? `1 recording · ${Math.max(1, Math.round(values.voiceRecording.duration))}s`
        : values.voiceClipName
          ? '1 recording'
          : 'None',
      step: 'evidence' as FormStep,
    },
    {
      label: 'Location',
      value: values.gps?.label ?? 'Not pinned',
      step: 'location' as FormStep,
    },
    {
      label: 'Ward',
      value: ward?.name ?? '—',
      step: 'location' as FormStep,
    },
    {
      label: 'Anonymous',
      value: values.anonymous ? 'Yes' : 'No',
      step: 'review' as FormStep,
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="border-b border-border bg-muted/40 px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Summary
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 px-4 py-3"
          >
            <span className="text-sm text-muted-foreground">{row.label}</span>
            <span className="max-w-[60%] text-right text-sm font-medium text-foreground">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


