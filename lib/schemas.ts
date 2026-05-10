import { z } from 'zod'

export const NewsDraftSchema = z.object({
  title: z.string().min(1).max(200).nullable(),
  category: z.enum(['academic', 'professional']).nullable(),
  tags: z.array(z.string()).nullable(),
  slug: z.string().regex(/^[a-z0-9-]+$/).max(60).nullable(),
  body_md: z.string().min(1).nullable(),
  assistant_message: z.string(),
})

export const NewsPublishSchema = z.object({
  title: z.string().min(1).max(200),
  category: z.enum(['academic', 'professional']),
  tags: z.array(z.string()).default([]),
  slug: z.string().regex(/^[a-z0-9-]+$/).max(60),
  body_md: z.string().min(1),
  published: z.boolean().default(true),
})

export const ProjectDraftSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).max(60),
  title: z.string().min(1).max(200),
  tagline: z.string().max(300).optional().nullable(),
  body_md: z.string().min(1),
  tech_stack: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  repo_url: z.string().url().optional().nullable(),
  demo_url: z.string().url().optional().nullable(),
  featured: z.boolean().default(false),
  display_order: z.number().int().default(0),
})

export const PublicationSchema = z.object({
  title: z.string().min(1),
  venue: z.string().min(1),
  authors: z.string().min(1),
  abstract: z.string().optional().nullable(),
  pdf_url: z.string().url().optional().nullable(),
  bibtex: z.string().optional().nullable(),
  published_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})

export const ExperienceSchema = z.object({
  organization: z.string().min(1),
  role: z.string().min(1),
  location: z.string().optional().nullable(),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable(),
  description_md: z.string().min(1),
  display_order: z.number().int().default(0),
})

export const VisitorChatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(2000),
})

export const VisitorChatRequestSchema = z.object({
  messages: z.array(VisitorChatMessageSchema).max(20),
})

export type NewsDraft = z.infer<typeof NewsDraftSchema>
export type NewsPublish = z.infer<typeof NewsPublishSchema>
export type ProjectDraft = z.infer<typeof ProjectDraftSchema>
export type Publication = z.infer<typeof PublicationSchema>
export type Experience = z.infer<typeof ExperienceSchema>
