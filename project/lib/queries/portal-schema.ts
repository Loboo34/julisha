import { z } from 'zod';

export const grievanceSchema = z.object({
  category: z.string().min(1, 'Please select a category'),
  subject: z
    .string()
    .min(8, 'Subject must be at least 8 characters')
    .max(120, 'Subject must be under 120 characters'),
  description: z
    .string()
    .min(20, 'Please describe your issue in at least 20 characters')
    .max(2000, 'Description must be under 2000 characters'),
  voiceClipName: z.string().optional(),
  voiceRecording: z
    .object({
      blob: z.instanceof(Blob),
      mimeType: z.string(),
      duration: z.number(),
      fileName: z.string(),
      fileSize: z.number(),
      audioUrl: z.string().optional(),
    })
    .optional(),
  images: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        preview: z.string(),
        size: z.number(),
      })
    )
    .max(3, 'You can attach up to 3 images')
    .optional(),
  gps: z
    .object({
      lat: z.number(),
      lng: z.number(),
      label: z.string(),
    })
    .nullable(),
  ward: z.string().min(1, 'Please select your ward'),
  language: z.string().min(1, 'Please select a language'),
  anonymous: z.boolean().default(false),
  name: z.string().optional(),
  phone: z.string().optional(),
});

export type GrievanceFormValues = z.infer<typeof grievanceSchema>;

export const grievanceDefaultValues: Partial<GrievanceFormValues> = {
  category: '',
  subject: '',
  description: '',
  voiceClipName: undefined,
  voiceRecording: undefined,
  images: [],
  gps: null,
  ward: '',
  language: 'en',
  anonymous: false,
  name: '',
  phone: '',
};

export type FormStep = 'details' | 'evidence' | 'location' | 'review';
