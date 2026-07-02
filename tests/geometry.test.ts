import { describe, expect, it } from "vitest";
import { getRoomById } from "../src/domain/osbCalculations";
import { createRenderPanel, getRoomBounds } from "../src/domain/geometry";

describe("Three.js geometry conversion", () => {
  it("converts a floor piece from millimeters to centered meters", () => {
    const room = getRoomById("secondFloor");
    const placement = room.placements.find((item) => item.id === "sf-1-place");

    expect(placement).toBeDefined();
    const panel = createRenderPanel(room, placement!);

    expect(panel).toMatchObject({
      id: "sf-1-place",
      kind: "horizontal",
      widthM: 2.5,
      heightM: 1.25,
      position: {
        x: -1.625,
        y: 0,
        z: -1.125
      }
    });
  });

  it("converts a wall piece to a vertical panel on its wall run", () => {
    const room = getRoomById("secondFloor");
    const placement = room.placements.find((item) => item.id === "sw-6-place");

    expect(placement).toBeDefined();
    const panel = createRenderPanel(room, placement!);

    expect(panel.kind).toBe("wall");
    expect(panel.widthM).toBe(1.25);
    expect(panel.heightM).toBe(2);
    expect(panel.position.x).toBeCloseTo(2.875);
    expect(panel.position.y).toBeCloseTo(1);
    expect(panel.position.z).toBeCloseTo(-0.625);
    expect(panel.rotationY).toBeCloseTo(Math.PI / 2);
  });

  it("returns room bounds in source millimeters", () => {
    expect(getRoomBounds(getRoomById("corridor"))).toEqual({
      widthMm: 5900,
      depthMm: 4600,
      heightMm: 2350,
      centerX: 2950,
      centerZ: 2300
    });
  });
});
