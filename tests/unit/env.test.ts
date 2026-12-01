import { describe, expect, it } from "vitest";
import { validateServerEnv } from "@/lib/validation/env";
describe("environment validation", () => {
  it("accepts supported runtime modes", () => {
    expect(validateServerEnv({ NODE_ENV: "test" }).success).toBe(true);
  });
  it("rejects invalid runtime modes", () => {
    expect(validateServerEnv({ NODE_ENV: "unsafe" }).success).toBe(false);
  });
});
