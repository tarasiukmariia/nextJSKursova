import { z } from "zod";

export const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/).optional(),
  content: z.string().min(10),
  coverUrl: z.string().url().optional().or(z.literal("")),
  published: z.boolean().optional().default(true),
});
