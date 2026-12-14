import { describe, expect, it } from "vitest";
import { bySeverity, severityStyle } from "~/lib/severity";
import type { GapSeverity } from "~/types/sage";

describe("severity", () => {
  it("sorts the most severe gaps first", () => {
    const gaps: { severity: GapSeverity }[] = [
      { severity: "minor" },
      { severity: "blocking" },
      { severity: "significant" },
    ];
    expect([...gaps].sort(bySeverity).map((g) => g.severity)).toEqual([
      "blocking",
      "significant",
      "minor",
    ]);
  });

  it("gives every severity a label and a color variable", () => {
    for (const s of ["blocking", "significant", "minor"] as const) {
      expect(severityStyle(s).label).not.toBe("");
      expect(severityStyle(s).color).toMatch(/^var\(--color-/);
    }
  });
});
