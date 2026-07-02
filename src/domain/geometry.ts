import type { Placement, Room, SourceSheet, WallRun } from "../types";

export interface RoomBounds {
  widthMm: number;
  depthMm: number;
  heightMm: number;
  centerX: number;
  centerZ: number;
}

export interface RenderPanel {
  id: string;
  pieceId: string;
  sheetId: string;
  label: string;
  surface: Placement["surface"];
  kind: Placement["kind"];
  color: string;
  widthM: number;
  heightM: number;
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotationX: number;
  rotationY: number;
}

export function mmToM(valueMm: number): number {
  return Number((valueMm / 1000).toFixed(4));
}

export function getRoomBounds(room: Room): RoomBounds {
  return {
    widthMm: room.floorPlan.widthMm,
    depthMm: room.floorPlan.depthMm,
    heightMm: room.heightMm,
    centerX: room.floorPlan.widthMm / 2,
    centerZ: room.floorPlan.depthMm / 2
  };
}

export function createRenderPanels(room: Room, placements: Placement[] = room.placements): RenderPanel[] {
  return placements.map((placement) => createRenderPanel(room, placement));
}

export function createRenderPanel(room: Room, placement: Placement): RenderPanel {
  if (placement.kind === "horizontal") {
    return createHorizontalPanel(room, placement);
  }
  return createWallPanel(room, placement);
}

function createHorizontalPanel(room: Room, placement: Extract<Placement, { kind: "horizontal" }>): RenderPanel {
  const bounds = getRoomBounds(room);
  const sheet = requireSheet(room, placement.sheetId);
  const x = placement.xMm + placement.widthMm / 2 - bounds.centerX;
  const z = placement.zMm + placement.depthMm / 2 - bounds.centerZ;

  return {
    id: placement.id,
    pieceId: placement.pieceId,
    sheetId: placement.sheetId,
    label: placement.label,
    surface: placement.surface,
    kind: placement.kind,
    color: sheet.color,
    widthM: mmToM(placement.widthMm),
    heightM: mmToM(placement.depthMm),
    position: {
      x: mmToM(x),
      y: mmToM(placement.elevationMm),
      z: mmToM(z)
    },
    rotationX: placement.surface === "floor" ? -Math.PI / 2 : Math.PI / 2,
    rotationY: 0
  };
}

function createWallPanel(room: Room, placement: Extract<Placement, { kind: "wall" }>): RenderPanel {
  const bounds = getRoomBounds(room);
  const sheet = requireSheet(room, placement.sheetId);
  const wallRun = requireWallRun(room, placement.wallRunId);
  const center = pointOnWallRun(wallRun, placement.offsetMm + placement.lengthMm / 2);

  return {
    id: placement.id,
    pieceId: placement.pieceId,
    sheetId: placement.sheetId,
    label: placement.label,
    surface: placement.surface,
    kind: placement.kind,
    color: sheet.color,
    widthM: mmToM(placement.lengthMm),
    heightM: mmToM(placement.heightMm),
    position: {
      x: mmToM(center.xMm - bounds.centerX),
      y: mmToM(placement.heightMm / 2),
      z: mmToM(center.zMm - bounds.centerZ)
    },
    rotationX: 0,
    rotationY: wallRunAngle(wallRun)
  };
}

function requireSheet(room: Room, sheetId: string): SourceSheet {
  const sheet = room.sourceSheets.find((candidate) => candidate.id === sheetId);
  if (!sheet) {
    throw new Error(`Unknown sheet ${sheetId} in room ${room.id}`);
  }
  return sheet;
}

function requireWallRun(room: Room, wallRunId: string): WallRun {
  const wallRun = room.wallRuns.find((candidate) => candidate.id === wallRunId);
  if (!wallRun) {
    throw new Error(`Unknown wall run ${wallRunId} in room ${room.id}`);
  }
  return wallRun;
}

function pointOnWallRun(wallRun: WallRun, offsetMm: number) {
  const dx = wallRun.end.xMm - wallRun.start.xMm;
  const dz = wallRun.end.zMm - wallRun.start.zMm;
  const length = Math.hypot(dx, dz);
  if (length === 0) {
    throw new Error(`Wall run ${wallRun.id} has zero length`);
  }
  return {
    xMm: wallRun.start.xMm + (dx / length) * offsetMm,
    zMm: wallRun.start.zMm + (dz / length) * offsetMm
  };
}

function wallRunAngle(wallRun: WallRun): number {
  return Math.atan2(wallRun.end.zMm - wallRun.start.zMm, wallRun.end.xMm - wallRun.start.xMm);
}
