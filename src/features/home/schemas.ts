import { z } from "zod";

export const CtaLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const PersonalNoteSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  context: z.string().min(1),
});

export const HeroSceneSchema = z.object({
  wordmark: z.literal("ghislain"),
  greeting: z.string().min(1),
  tagline: z.literal("I build what people use and feel."),
  subtitle: z.string().min(1),
  location: z.string().min(1),
  primaryCta: CtaLinkSchema,
  secondaryCta: CtaLinkSchema,
  scrollHint: z.string().min(1),
});

export const AboutSceneSchema = z.object({
  id: z.literal("story"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(2),
  cta: CtaLinkSchema,
  note: PersonalNoteSchema,
});

export const ProjectStatusSchema = z.enum([
  "Live",
  "In development",
  "Experiment",
  "In production",
]);

export const ProjectStorySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  status: ProjectStatusSchema,
  tagline: z.string().min(1),
  story: z.string().min(1),
  role: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean(),
});

export const WorkSceneSchema = z.object({
  id: z.literal("work"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1),
  projects: z.array(ProjectStorySchema).min(6),
});

export const CapabilityItemSchema = z.object({
  number: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  details: z.array(z.string().min(1)).min(1),
});

export const CapabilitiesSceneSchema = z.object({
  id: z.literal("capabilities"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1),
  pillars: z.array(CapabilityItemSchema).length(6),
});

export const JourneyMilestoneSchema = z.object({
  id: z.string().min(1),
  chapter: z.string().min(1),
  title: z.string().min(1),
  story: z.string().min(1),
});

export const JourneySceneSchema = z.object({
  id: z.literal("journey"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  milestones: z.array(JourneyMilestoneSchema).min(4),
  note: PersonalNoteSchema,
});

export const PlaygroundPreviewSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  concept: z.string().min(1),
  status: z.string().min(1),
});

export const PlaygroundSceneSchema = z.object({
  id: z.literal("playground"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1),
  experiments: z.array(PlaygroundPreviewSchema).min(5),
  cta: CtaLinkSchema,
});

export const NowSceneSchema = z.object({
  id: z.literal("now"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  currentlyBuilding: z.array(z.string().min(1)).min(1),
  location: z.string().min(1),
  timeZone: z.string().min(1),
  onMyMind: z.string().min(1),
  currentChapter: z.string().min(1),
  note: PersonalNoteSchema,
});

export const FutureSceneSchema = z.object({
  id: z.literal("future"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  visionTitle: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(2),
});

export const ContactSceneSchema = z.object({
  id: z.literal("contact"),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  invitation: z.string().min(1),
  prompts: z.array(z.string().min(1)).min(4),
  location: z.string().min(1),
  closingNote: z.string().min(1),
});

export const HomeContentSchema = z.object({
  hero: HeroSceneSchema,
  about: AboutSceneSchema,
  work: WorkSceneSchema,
  capabilities: CapabilitiesSceneSchema,
  journey: JourneySceneSchema,
  playground: PlaygroundSceneSchema,
  now: NowSceneSchema,
  future: FutureSceneSchema,
  contact: ContactSceneSchema,
});

export type CtaLink = z.infer<typeof CtaLinkSchema>;
export type PersonalNote = z.infer<typeof PersonalNoteSchema>;
export type HeroScene = z.infer<typeof HeroSceneSchema>;
export type AboutScene = z.infer<typeof AboutSceneSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;
export type ProjectStory = z.infer<typeof ProjectStorySchema>;
export type WorkScene = z.infer<typeof WorkSceneSchema>;
export type CapabilityItem = z.infer<typeof CapabilityItemSchema>;
export type CapabilitiesScene = z.infer<typeof CapabilitiesSceneSchema>;
export type JourneyMilestone = z.infer<typeof JourneyMilestoneSchema>;
export type JourneyScene = z.infer<typeof JourneySceneSchema>;
export type PlaygroundPreview = z.infer<typeof PlaygroundPreviewSchema>;
export type PlaygroundScene = z.infer<typeof PlaygroundSceneSchema>;
export type NowScene = z.infer<typeof NowSceneSchema>;
export type FutureScene = z.infer<typeof FutureSceneSchema>;
export type ContactScene = z.infer<typeof ContactSceneSchema>;
export type HomeContent = z.infer<typeof HomeContentSchema>;
