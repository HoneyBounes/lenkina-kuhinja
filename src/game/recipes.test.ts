import { describe, expect, it } from "vitest";
import { RECIPES } from "./recipes";

describe("Recipe preparation choices", () => {
  it("offers all eleven recipes for medals", () => {
    expect(RECIPES).toHaveLength(11);
    expect(RECIPES.map((recipe) => recipe.id)).toEqual(expect.arrayContaining(["burek", "pops", "lazanje"]));
  });

  for (const id of ["taljatele", "tortilje", "burgeri", "kiflice", "kolacici", "brookie", "pica", "box", "burek", "pops", "lazanje"]) {
    it(`${id} contains exactly one stage with two required preparation actions`, () => {
      const recipe = RECIPES.find((r) => r.id === id);
      expect(recipe).toBeDefined();
      const choices = recipe?.steps.filter((step) => step.kind === "multi") ?? [];
      expect(choices).toHaveLength(1);
      const choice = choices[0];
      if (!choice || choice.kind !== "multi") throw new Error("Missing choice stage");
      expect(choice.tasks).toHaveLength(2);
      expect(choice.tasks.every((task) => task.kind !== "multi")).toBe(true);
    });
  }
});