import { describe, it, expect } from "vitest";
import { calculateDimensions } from "./geometry";

describe("calculateDimensions", () => {
  it("calculates width/height for a standard 16:9 monitor", () => {
    const result = calculateDimensions(24, "16:9");
    expect(result.width).toBeCloseTo(531.36, 1);
    expect(result.height).toBeCloseTo(298.89, 1);
  });

  it("calculates width/height for a 16:10 laptop", () => {
    const result = calculateDimensions(16, "16:10");
    expect(result.width).toBeCloseTo(344.63, 1);
    expect(result.height).toBeCloseTo(215.4, 1);
  });

  it("returns 0/0 when diagonal is 0 or missing", () => {
    expect(calculateDimensions(0, "16:9")).toEqual({ width: 0, height: 0 });
  });

  it("returns 0/0 when aspect ratio has no colon", () => {
    expect(calculateDimensions(24, "169")).toEqual({ width: 0, height: 0 });
  });

  it("returns 0/0 when aspect ratio parts are zero", () => {
    expect(calculateDimensions(24, "0:9")).toEqual({ width: 0, height: 0 });
  });

  it("returns 0/0 when aspect ratio parts are negative", () => {
    expect(calculateDimensions(24, "-16:9")).toEqual({ width: 0, height: 0 });
  });

  it("handles decimal aspect ratios like 18.5:9", () => {
    const result = calculateDimensions(6.1, "19.5:9");
    const reconstructedDiagonal = Math.sqrt(
      result.width ** 2 + result.height ** 2,
    );
    expect(reconstructedDiagonal).toBeCloseTo(6.1 * 25.4, 1);
  });
});
