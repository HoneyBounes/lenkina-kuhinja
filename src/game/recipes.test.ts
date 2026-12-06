import { describe, expect, it } from "vitest";
import { RECIPES, isRecipeUnlocked } from "./recipes";

describe("Recipe preparation choices", () => {
  it("offers thirteen recipes for medals", () => {
    expect(RECIPES).toHaveLength(13);
    expect(RECIPES.map((recipe) => recipe.id)).toEqual(expect.arrayContaining(["burek", "pops", "lazanje"]));
  });

  for (const id of ["taljatele", "tortilje", "burgeri", "kiflice", "kolacici", "brookie", "pica", "box", "burek", "pops", "lazanje", "palacinke", "vruca-cokolada"]) {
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
  it("unlocks hot chocolate only after all twelve normal medals", () => {
    const secret = RECIPES.find((r) => r.id === "vruca-cokolada");
    if (!secret) throw new Error("Missing secret recipe");
    const medals = RECIPES.filter((r) => !r.secret).map((r) => r.id);
    expect(isRecipeUnlocked(secret, [])).toBe(false);
    expect(isRecipeUnlocked(secret, [...medals.slice(1), "unknown"])).toBe(false);
    expect(isRecipeUnlocked(secret, medals)).toBe(true);
  });
  it("keeps twelve normal recipes including pancakes playable from the start", () => {
    const original = RECIPES.filter((r) => !r.secret);
    expect(original).toHaveLength(12);
    expect(original.some((r) => r.id === "palacinke")).toBe(true);
    expect(original.every((r) => isRecipeUnlocked(r, []))).toBe(true);
  });
  it("requires flipping pancakes before filling and serving", () => {
    const recipe = RECIPES.find((r) => r.id === "palacinke");
    expect(recipe?.steps.find((s) => s.kind === "fry")).toMatchObject({ count: 3, flip: true, vessel: "pan" });
    expect(recipe?.steps.at(-1)?.kind).toBe("plate");
  });
  it("makes the boyfriend cook the secret hot chocolate", () => {
    expect(RECIPES.find((r) => r.id === "vruca-cokolada")).toMatchObject({ secret: true, chef: "boyfriend" });
  });
});