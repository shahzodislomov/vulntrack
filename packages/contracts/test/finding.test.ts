import { describe, expect, it } from "vitest";
import { findingInputSchema } from "../src/index";

describe("findingInputSchema", () => {
  it("normalizes a valid finding and defaults its status", () => {
    const result = findingInputSchema.parse({
      title: "  Exposed administration panel  ",
      description: "The administration panel is reachable without network restrictions.",
      severity: "high",
      projectId: "project-1",
    });

    expect(result.title).toBe("Exposed administration panel");
    expect(result.status).toBe("open");
  });

  it("rejects unsupported severity values", () => {
    expect(() => findingInputSchema.parse({
      title: "Invalid severity",
      description: "This input deliberately carries an invalid severity value.",
      severity: "urgent",
      projectId: "project-1",
    })).toThrow();
  });
});
