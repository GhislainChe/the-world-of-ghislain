import { describe, expect, it } from "vitest";

import { getHomeContent, HomeContentSchema } from "@/features/home";

describe("home content data layer", () => {
  it("validates all 9 scenes against HomeContentSchema", () => {
    const content = getHomeContent();
    const parsed = HomeContentSchema.safeParse(content);

    expect(parsed.success).toBe(true);
    expect(Object.keys(content)).toEqual([
      "hero",
      "about",
      "work",
      "capabilities",
      "journey",
      "playground",
      "now",
      "future",
      "contact",
    ]);
  });

  it("preserves official wordmark, tagline, and aligned section IDs", () => {
    const content = getHomeContent();

    expect(content.hero.wordmark).toBe("ghislain");
    expect(content.hero.tagline).toBe("I build what people use and feel.");

    const sectionIds = [
      content.about.id,
      content.work.id,
      content.capabilities.id,
      content.journey.id,
      content.playground.id,
      content.now.id,
      content.future.id,
      content.contact.id,
    ];
    expect(sectionIds).toEqual([
      "story",
      "work",
      "capabilities",
      "journey",
      "playground",
      "now",
      "future",
      "contact",
    ]);
  });

  it("includes all real projects, capability pillars, and playground previews", () => {
    const content = getHomeContent();

    expect(content.work.projects.map((project) => project.title)).toEqual([
      "Accordly",
      "BE WISE INNOVATION",
      "Meet My Crew",
      "BE WISE",
      "WhatsApp Automation",
      "NF_PRODUCTION & Film Work",
    ]);

    expect(content.capabilities.pillars.map((pillar) => pillar.title)).toEqual([
      "I build.",
      "I design.",
      "I tell stories.",
      "I simplify.",
      "I experiment.",
      "I dream big.",
    ]);

    expect(
      content.playground.experiments.map((experiment) => experiment.title),
    ).toEqual([
      "Gravity Lab",
      "Particle Universe",
      "Liquid Reality",
      "Type Playground",
      "My 3D Desk",
    ]);
  });

  it("contains no placeholder text", () => {
    const serialized = JSON.stringify(getHomeContent());

    expect(serialized).not.toMatch(/\b(TODO|TBD|FIXME)\b/i);
    expect(serialized).not.toMatch(/lorem ipsum/i);
  });
});
