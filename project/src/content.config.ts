import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().min(1);
const entry = z.object({ title: text, description: text });
const flow = z.object({ label: text, steps: z.array(text).min(2) });
const section = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  paragraphs: z.array(text).min(1),
  images: z
    .array(
      z.enum([
        "landing",
        "speaking-workspace",
        "speaking-assessment",
        "topic-discovery",
        "sleep-tracking",
        "sleep-journal",
        "water-tracking",
        "water-progress",
      ]),
    )
    .optional(),
  diagram: z.enum(["speaking", "flow"]).optional(),
});
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: z.object({
    title: text,
    subtitle: text,
    summary: text,
    organization: z.url(),
    featured: z.boolean(),
    tags: z.array(text).min(1),
    duration: text,
    teamSize: z.number().int().positive(),
    projectType: text,
    role: text,
    stack: z.array(text).min(1),
    sources: z.array(z.object({ label: text, href: z.url() })).optional(),
    context: text,
    contributions: z.array(entry).min(1),
    sections: z.array(section).optional(),
    flows: z.array(flow).optional(),
    highlights: z.array(entry).optional(),
    perspective: text.optional(),
    demo: z
      .object({
        duration: text,
        summary: text,
        chapters: z
          .array(
            z.object({
              label: text,
              seconds: z.number().int().nonnegative(),
              description: text,
            }),
          )
          .min(1),
      })
      .optional(),
  }),
});

export const collections = { projects };
