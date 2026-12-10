import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entry = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: z.object({
    title: z.string().min(1),
    subtitle: z.string().min(1),
    summary: z.string().min(1),
    organization: z.url(),
    featured: z.boolean(),
    tags: z.array(z.string()).min(1),
    context: z.string().min(1),
    contributions: z.array(entry).min(1),
    flows: z
      .array(
        z.object({
          label: z.string().min(1),
          steps: z.array(z.string()).min(2),
        }),
      )
      .min(1),
    highlights: z.array(entry).min(1),
  }),
});

export const collections = { projects };
