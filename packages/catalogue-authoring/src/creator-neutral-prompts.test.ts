import { describe, expect, it } from "vitest";

import { artStyleLibrary } from "./art-styles.js";
import { bookAuthoringCampaign } from "./books-edition.js";
import { buildCommonAchievementProject } from "./common-achievement-campaign.js";
import { commonAchievementIdeas } from "./common-achievements.js";
import { educationMilestoneCampaign } from "./education-milestones.js";
import { compileManufacturableCandidatePrompt } from "./manufacturable-prompt-recipe.js";
import { michelinDiningCampaign } from "./michelin-dining.js";
import { nationalParkCampaign } from "./national-parks-campaign.js";
import { compileCandidatePrompt } from "./prompt-recipe.js";
import { usStateCampaign } from "./us-states-campaign.js";
import { videoGameAuthoringCampaign } from "./video-games-edition.js";

const forbiddenNamedCreatorPatterns = [
  { label: "Moebius", pattern: /\b(?:moebius|m\u00f6bius)\b/iu },
  { label: "Jean Giraud", pattern: /\bjean\s+giraud\b/iu },
] as const;

function findForbiddenNamedCreators(text: string): string[] {
  return forbiddenNamedCreatorPatterns.filter(({ pattern }) => pattern.test(text)).map(({ label }) => label);
}

describe("compiled production prompts forbid named-creator imitation strings", () => {
  it("proves the guard rejects forbidden creator names", () => {
    expect(findForbiddenNamedCreators("Render like Moebius with fine lines.")).toEqual(["Moebius"]);
    expect(findForbiddenNamedCreators("Inspired by M\u00f6bius desert plates.")).toEqual(["Moebius"]);
    expect(findForbiddenNamedCreators("Channel Jean Giraud ink washes.")).toEqual(["Jean Giraud"]);
    expect(findForbiddenNamedCreators("Luminous ligne claire contour lines.")).toEqual([]);
  });

  it("produces zero forbidden named-creator strings across every registered style in v1 and v2 recipes", () => {
    const sampleProject = nationalParkCampaign[0];
    const sampleCandidate = sampleProject.candidates[0];
    expect(artStyleLibrary.length).toBeGreaterThan(0);

    for (const style of artStyleLibrary) {
      const v1 = compileCandidatePrompt(sampleProject.brief, {
        ...sampleCandidate,
        styleId: style.id,
      });
      const v2 = compileManufacturableCandidatePrompt(sampleProject.brief, {
        ...sampleCandidate,
        styleId: style.id,
      });

      expect(
        findForbiddenNamedCreators(v1.prompt),
        `v1 compiled prompt for style ${style.id} must not contain forbidden creator names`,
      ).toEqual([]);
      expect(
        findForbiddenNamedCreators(v2.prompt),
        `v2 compiled prompt for style ${style.id} must not contain forbidden creator names`,
      ).toEqual([]);
    }
  });

  it("produces zero forbidden named-creator strings across all compiled catalogue campaigns", () => {
    const allProjects = [
      ...nationalParkCampaign,
      ...usStateCampaign,
      ...bookAuthoringCampaign,
      ...videoGameAuthoringCampaign,
      ...educationMilestoneCampaign,
      ...michelinDiningCampaign,
      ...commonAchievementIdeas.map((idea) => buildCommonAchievementProject(idea)),
    ];
    expect(allProjects.length).toBeGreaterThan(0);

    let checkedPrompts = 0;
    for (const project of allProjects) {
      for (const candidate of project.candidates) {
        const compiled = compileManufacturableCandidatePrompt(project.brief, candidate);
        expect(
          findForbiddenNamedCreators(compiled.prompt),
          `compiled prompt for ${candidate.candidateKey} must not contain forbidden creator names`,
        ).toEqual([]);
        checkedPrompts += 1;
      }
    }
    expect(checkedPrompts).toBeGreaterThan(0);
  });
});
