import { describe, expect, it } from "vitest";
import { ROLE_TYPES, roleTypeById } from "~/data/role-taxonomy";
import postingsData from "~/data/job-postings.json";
import {
  postingCountForRole,
  postingsForRole,
  shortlistForRole,
  storedPostingById,
} from "~/lib/job-retrieval";

const postings = postingsData.postings;

describe("job postings data", () => {
  it("has unique posting ids", () => {
    const ids = postings.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only uses role types from the taxonomy", () => {
    for (const p of postings)
      expect(roleTypeById(p.role_type), p.id).toBeDefined();
  });

  it("backs every role type with more than one posting, so gaps can recur", () => {
    for (const role of ROLE_TYPES)
      expect(postingCountForRole(role.id), role.id).toBeGreaterThan(1);
  });

  it("gives every posting a source URL and at least one requirement excerpt", () => {
    for (const p of postings) {
      expect(() => new URL(p.source_url), p.id).not.toThrow();
      expect(p.requirement_excerpts.length, p.id).toBeGreaterThan(0);
    }
  });
});

describe("retrieval", () => {
  it("filters postings by role type", () => {
    const role = ROLE_TYPES[0]!.id;
    expect(postingsForRole(role).every((p) => p.role_type === role)).toBe(true);
    expect(postingsForRole("no-such-role")).toEqual([]);
  });

  it("sends the model no display-only fields", () => {
    for (const role of ROLE_TYPES) {
      for (const p of shortlistForRole(role.id)) {
        expect(Object.keys(p).sort()).toEqual(
          [
            "captured_date",
            "id",
            "requirement_excerpts",
            "role_type",
            "source_url",
          ].sort(),
        );
      }
    }
  });

  it("looks up a stored posting by id", () => {
    const first = postings[0]!;
    expect(storedPostingById(first.id)?.title).toBe(first.title);
    expect(storedPostingById("missing")).toBeUndefined();
  });
});
