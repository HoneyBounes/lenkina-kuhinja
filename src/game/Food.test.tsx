import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Item } from "./Food";

describe("Food artwork", () => {
  it.each(["🥐", "🫓", "🥩", "🍗", "🔪"])("restores the system emoji for %s", (value) => {
    const { container } = render(<Item v={value} />);
    expect(container).toHaveTextContent(value);
    expect(container.querySelector("svg")).toBeNull();
  });

  it.each(["noodles", "pasta", "🍝", "mozzarella", "brookie", "🫒", "🫙", "🫧", "burek", "pops", "cake-ball", "lazanje", "sheet"])("keeps the original drawing for %s", (value) => {
    const { container } = render(<Item v={value} />);
    expect(container.querySelector("svg")).not.toBeNull();
  });
});
