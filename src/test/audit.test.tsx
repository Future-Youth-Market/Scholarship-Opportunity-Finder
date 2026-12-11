import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "../App";
import type { Listing } from "../data/schema";
import { awardAmount, matchesCriteria, sortScholarships } from "../lib/search";

const listing: Listing = {
  id: "synthetic-audit",
  name: "SYNTHETIC Audit Award",
  provider: "SYNTHETIC Provider",
  informationUrl: "https://example.invalid",
  reviewStatus: "pending-review",
};

describe("criteria regression cases", () => {
  it("handles the explicit age formats in the full published dataset", () => {
    for (const eligibility of [
      "- Ages 16–26.",
      "-Must be between 14 and 20 years old on the deadline.",
      "-Open internationally to students ages 11–18.",
    ]) {
      expect(matchesCriteria({ ...listing, eligibility }, "", 30, 0)).toBe(
        false,
      );
      expect(matchesCriteria({ ...listing, eligibility }, "", 18, 0)).toBe(
        true,
      );
    }
  });
  it("compares per-scholarship amounts in the published NFPA award format", () => {
    const award = "Multiple scholarships of $2,500";
    expect(awardAmount(award)).toBe(2500);
    expect(matchesCriteria({ ...listing, award }, "", undefined, 2000)).toBe(
      true,
    );
    expect(matchesCriteria({ ...listing, award }, "", undefined, 3000)).toBe(
      false,
    );
  });
  it("compares explicit decimals and ranges without accepting malformed amounts", () => {
    expect(awardAmount("$1,500.50")).toBe(1500.5);
    expect(awardAmount("$25,000–100,000")).toBe(100000);
    expect(awardAmount("$1,50")).toBeUndefined();
    expect(awardAmount("$10 million")).toBeUndefined();
    expect(awardAmount("$9,999,999,999,999,999")).toBeUndefined();
    expect(awardAmount("1000")).toBeUndefined();
    expect(awardAmount("Varies")).toBeUndefined();
    const rows = [
      { ...listing, id: "unknown", award: "Varies" },
      { ...listing, id: "low", award: "$1,500.50" },
      { ...listing, id: "high", award: "$25,000–100,000" },
    ];
    expect(sortScholarships(rows, "award-high").map((s) => s.id)).toEqual([
      "high",
      "low",
      "unknown",
    ]);
    expect(sortScholarships(rows, "award-low").map((s) => s.id)).toEqual([
      "low",
      "high",
      "unknown",
    ]);
  });
  it("matches location words without matching US inside must", () => {
    expect(
      matchesCriteria(
        { ...listing, eligibility: "Must be a student in Canada." },
        "U.S.",
        undefined,
        0,
      ),
    ).toBe(false);
    expect(
      matchesCriteria(
        { ...listing, eligibility: "Must be a U.S. resident." },
        "U.S.",
        undefined,
        0,
      ),
    ).toBe(true);
    expect(
      matchesCriteria(
        {
          ...listing,
          eligibility: "Resident of Kentucky, West Virginia, or Virginia.",
        },
        "Kentucky",
        undefined,
        0,
      ),
    ).toBe(true);
  });
  it("keeps conditional parental-consent text separate from applicant age limits", () => {
    expect(
      matchesCriteria(
        {
          ...listing,
          eligibility: "Applicants under 18 must have parental consent.",
        },
        "",
        25,
        0,
      ),
    ).toBe(true);
    expect(
      matchesCriteria({ ...listing, eligibility: "Age: 16-26." }, "", 27, 0),
    ).toBe(false);
    expect(
      matchesCriteria(
        { ...listing, eligibility: "-Must be under the age 19" },
        "",
        19,
        0,
      ),
    ).toBe(false);
    expect(
      matchesCriteria(
        { ...listing, eligibility: "-Must be 18 or younger" },
        "",
        18,
        0,
      ),
    ).toBe(true);
    expect(
      matchesCriteria(
        { ...listing, eligibility: "Must be under 18 or over 25." },
        "",
        27,
        0,
      ),
    ).toBe(true);
  });
  it.each(["age=-1", "age=121", "age=abc", "award=-1", "award=Infinity"])(
    "reports invalid numeric query %s",
    (query) => {
      vi.spyOn(window, "scrollTo").mockImplementation(() => {});
      render(
        <MemoryRouter initialEntries={["/scholarships?" + query]}>
          <App scholarships={[listing]} />
        </MemoryRouter>,
      );
      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Check your filter values" }),
      ).toBeInTheDocument();
    },
  );
});
