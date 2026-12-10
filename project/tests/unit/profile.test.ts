import { describe, expect, it } from "vitest";
import { navigation, profile } from "../../src/data/profile";

describe("profile availability", () => {
  it("uses the confirmed identity, contact destinations, and internship availability", () => {
    expect(profile.fullName).toBe("Nguyễn Văn Anh Đức");
    expect(profile.name).toBe("Duc Nguyen");
    expect(profile.email).toBe("nguyenvananhduc2005@gmail.com");
    expect(profile.socials).toEqual([
      { label: "GitHub", href: "https://github.com/dickese" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/duc-nguyen-b042032b7/",
      },
    ]);
    expect(profile.availability).toBe("Open to internship opportunities");
    expect(profile.education).toEqual({
      institution: "Industrial University of Ho Chi Minh City (IUH)",
      program: "Software Engineering",
      period: "September 2023 – December 2027 (expected)",
    });
  });
  it("shows the internship duration without inventing dates", () => {
    expect(profile.internship).toMatchObject({
      duration: "2 months",
      title: "Java Developer Intern · Long Van System Solution",
    });
  });
  it("prioritizes the owner's three core technologies", async () => {
    const { coreTechnologies } = await import("../../src/data/toolkit");
    expect(coreTechnologies).toEqual(["Spring Boot", "React", "Docker"]);
  });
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
