import { describe, expect, it } from "vitest";
import { navigation, profile } from "../../src/data/profile";

describe("profile availability", () => {
  it("shows the Journey navigation only when dated entries exist", () => {
    expect(navigation.some(({ id }) => id === "journey")).toBe(
      profile.journey.length > 0,
    );
  });
  it("uses unique section IDs and approved section order", () => {
    const ids = navigation.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => id !== "journey")).toEqual([
      "home",
      "about",
      "work",
      "contact",
    ]);
  });
});
