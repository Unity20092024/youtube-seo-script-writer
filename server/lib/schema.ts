import { z } from "zod";

export const SectionId = z.enum([
  "HOOK",
  "BODY",
  "AGENCY1",
  "AGENCY2",
  "AGENCY3",
  "AGENCY4",
  "BONUS",
  "CONCLUSION",
  "CUSTOM",
]);

export const Section = z.object({
  id: SectionId,
  timestampStart: z.string(),
  timestampEnd: z.string(),
  script: z.string(),
  midjourneyPrompt: z.string().optional().default(""),
  doodleBoard: z.array(z.string()).optional().default([]),
});

export const ScriptResult = z.object({
  seoTitle: z.string(),
  durationSeconds: z.number().int().positive(),
  sections: z.array(Section).min(1),
  seoDescription: z.string(),
  hashtags: z.array(z.string()).min(1),
  searchTerms: z.array(z.string()).min(1),
  elevenLabsFlatScript: z.string(),
  markdown: z.string(),
});

export type TScriptResult = z.infer<typeof ScriptResult>;
