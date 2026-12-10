import type { ImageMetadata } from "astro";

const assets = import.meta.glob<ImageMetadata>(
  "../assets/{engolearn,vitaloom,projects}/*.webp",
  { eager: true, import: "default" },
);

const picture = (path: string) => assets[`../assets/${path}.webp`];

export const projectImages = {
  landing: {
    src: picture("engolearn/landing"),
    alt: "EngoLearn public landing page with a placement-test action and CEFR learning roadmap",
    caption: "EngoLearn landing page · CEFR-aligned learning",
    variant: "desktop",
  },
  "speaking-workspace": {
    src: picture("engolearn/speaking-workspace"),
    alt: "Café role-play workspace with AI reply suggestions and sentence corrections",
    caption:
      "Speaking workspace · café role-play, reply suggestions, and corrections",
    variant: "desktop",
  },
  "speaking-assessment": {
    src: picture("engolearn/speaking-assessment"),
    alt: "Café session assessment showing pronunciation, fluency, grammar, vocabulary, and saved dialogue",
    caption:
      "Speaking assessment · example session scores and practice feedback",
    variant: "desktop",
  },
  "topic-discovery": {
    src: picture("engolearn/topic-discovery"),
    alt: "EngoLearn topic browser with CEFR filters and real-world learning topics",
    caption: "Topic discovery · browsing real-world scenarios by CEFR level",
    variant: "desktop",
  },
  "sleep-tracking": {
    src: picture("vitaloom/sleep-tracking"),
    alt: "Sleep tracking illustration with the latest sleep record, goal progress, and an insight",
    caption: "Sleep tracking · UI concept illustration",
    variant: "portrait",
  },
  "sleep-journal": {
    src: picture("vitaloom/sleep-journal"),
    alt: "Sleep journal illustration with example records grouped by date",
    caption: "Sleep journal · UI concept illustration",
    variant: "portrait",
  },
  "water-tracking": {
    src: picture("vitaloom/water-tracking"),
    alt: "Water tracking illustration with daily intake, quick logging, and history",
    caption: "Water tracking · UI concept illustration",
    variant: "portrait",
  },
  "water-progress": {
    src: picture("vitaloom/water-progress"),
    alt: "Hydration progress illustration with a weekly trend and daily log",
    caption: "Hydration progress · UI concept illustration",
    variant: "portrait",
  },
} as const;

export type ProjectImageKey = keyof typeof projectImages;
export type ProjectImage = (typeof projectImages)[ProjectImageKey];

export function projectCover(slug: string) {
  switch (slug) {
    case "engolearn":
      return {
        images: [projectImages.landing],
        fallback: picture("projects/engolearn"),
      };
    case "vitaloom":
      return {
        images: [
          projectImages["sleep-tracking"],
          projectImages["water-tracking"],
        ],
        fallback: picture("projects/vitaloom"),
      };
    default:
      return { images: [] };
  }
}
