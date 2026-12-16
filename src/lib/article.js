import { z } from "zod";

const text = z.string().trim().min(1);
const translation = z.object({
  title: text,
  topic: text,
  summary: text,
  paragraphs: z.array(text).min(1),
});

export const articleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  cover: z
    .string()
    .regex(/^\/[\w/-]+\.(png|webp|jpe?g|avif)$/i)
    .optional(),
  date: z.string().date(),
  en: translation,
  es: translation,
  pt: translation,
});
