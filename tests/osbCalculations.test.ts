import { describe, expect, it } from "vitest";
import {
  getProjectTotals,
  getRoomById,
  getRoomSurfaceCoverage
} from "../src/domain/osbCalculations";

describe("OSB project totals", () => {
  it("matches the purchase totals from the source requirement", () => {
    expect(getProjectTotals()).toEqual({
      materialTotals: {
        osb11: {
          article: "18693677",
          sheetCount: 9,
          totalPriceRub: 7848
        },
        osb8: {
          article: "18693669",
          sheetCount: 46,
          totalPriceRub: 32384
        }
      },
      sheetCount: 55,
      totalPriceRub: 40232
    });
  });

  it("matches key room surface coverage from the source requirement", () => {
    expect(getRoomSurfaceCoverage(getRoomById("corridor"))).toMatchObject({
      floorAreaMm2: 14_380_000,
      ceilingAreaMm2: 14_380_000,
      wallAreaMm2: 32_195_000
    });

    expect(getRoomSurfaceCoverage(getRoomById("secondFloor"))).toMatchObject({
      floorAreaMm2: 20_125_000,
      ceilingAreaMm2: 20_125_000,
      wallAreaMm2: 37_000_000
    });
  });
});
