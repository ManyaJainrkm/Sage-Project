import { describe, expect, it } from "vitest";
import {
  buildParsedResume,
  normalizeResumeWhitespace,
} from "~/lib/resume-profile";

describe("normalizeResumeWhitespace", () => {
  it("collapses spaces and tabs inside a line and trims each line", () => {
    expect(normalizeResumeWhitespace("  Built   a\tparser  ")).toBe(
      "Built a parser",
    );
  });

  it("normalizes Windows and old Mac line endings", () => {
    expect(normalizeResumeWhitespace("a\r\nb\rc")).toBe("a\nb\nc");
  });

  it("keeps at most one blank line between blocks and trims the ends", () => {
    expect(
      normalizeResumeWhitespace("\n\nEducation\n\n\n\nExperience\n\n"),
    ).toBe("Education\n\nExperience");
  });

  it("never changes, drops or reorders a word", () => {
    const raw =
      "  Led  migration   to\tPostgres,\r\n\r\n\r\n  cut p95   latency 40%  ";
    const words = (s: string) => s.split(/\s+/).filter(Boolean);
    expect(words(normalizeResumeWhitespace(raw))).toEqual(words(raw));
  });

  it("wraps the result as structured_text", () => {
    expect(buildParsedResume(" a  b ")).toEqual({ structured_text: "a b" });
  });
});
