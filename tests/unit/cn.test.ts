import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utilities/cn";
describe("cn", () => {
  it("joins present classes", () => {
    expect(cn("one", false, null, "two")).toBe("one two");
  });
});
