import { osbProject } from "../data/osbProject";
import type {
  CutPiece,
  MaterialId,
  ProjectData,
  ProjectTotals,
  Room,
  RoomId,
  SourceSheet,
  SurfaceFilter,
  SurfaceKind
} from "../types";

export function getProjectTotals(project: ProjectData = osbProject): ProjectTotals {
  const materialTotals = Object.fromEntries(
    Object.entries(project.materials).map(([id, material]) => [
      id,
      {
        article: material.article,
        sheetCount: 0,
        totalPriceRub: 0
      }
    ])
  ) as ProjectTotals["materialTotals"];

  for (const room of project.rooms) {
    for (const need of room.materialNeeds) {
      const total = materialTotals[need.materialId];
      total.sheetCount += need.sheetCount;
      total.totalPriceRub += need.sheetCount * project.materials[need.materialId].unitPriceRub;
    }
  }

  return {
    materialTotals,
    sheetCount: Object.values(materialTotals).reduce((sum, item) => sum + item.sheetCount, 0),
    totalPriceRub: Object.values(materialTotals).reduce((sum, item) => sum + item.totalPriceRub, 0)
  };
}

export function getRoomById(roomId: RoomId, project: ProjectData = osbProject): Room {
  const room = project.rooms.find((candidate) => candidate.id === roomId);
  if (!room) {
    throw new Error(`Unknown room: ${roomId}`);
  }
  return room;
}

export function getRoomMaterialTotals(room: Room, project: ProjectData = osbProject) {
  return room.materialNeeds.map((need) => {
    const material = project.materials[need.materialId];
    return {
      ...need,
      material,
      totalPriceRub: need.sheetCount * material.unitPriceRub
    };
  });
}

export function getRoomSheets(room: Room, surfaceFilter: SurfaceFilter): SourceSheet[] {
  if (surfaceFilter === "all") {
    return room.sourceSheets;
  }
  return room.sourceSheets.filter((sheet) => sheet.surface === surfaceFilter);
}

export function getVisiblePieces(room: Room, surfaceFilter: SurfaceFilter): CutPiece[] {
  return getRoomSheets(room, surfaceFilter).flatMap((sheet) => sheet.pieces);
}

export function getSurfaceOptions(room: Room): SurfaceKind[] {
  const surfaces = new Set<SurfaceKind>();
  for (const placement of room.placements) {
    surfaces.add(placement.surface);
  }
  return Array.from(surfaces);
}

export function getRoomSurfaceCoverage(room: Room) {
  return room.placements.reduce(
    (coverage, placement) => {
      if (placement.kind === "horizontal" && placement.surface === "floor") {
        coverage.floorAreaMm2 += placement.widthMm * placement.depthMm;
      }
      if (placement.kind === "horizontal" && placement.surface === "ceiling") {
        coverage.ceilingAreaMm2 += placement.widthMm * placement.depthMm;
      }
      if (placement.kind === "wall") {
        coverage.wallAreaMm2 += placement.lengthMm * placement.heightMm;
      }
      return coverage;
    },
    {
      floorAreaMm2: 0,
      ceilingAreaMm2: 0,
      wallAreaMm2: 0
    }
  );
}

export function findPiece(room: Room, pieceId: string): CutPiece | undefined {
  for (const sheet of room.sourceSheets) {
    const found = sheet.pieces.find((piece) => piece.id === pieceId);
    if (found) {
      return found;
    }
  }
  return undefined;
}

export function findSheet(room: Room, sheetId: string): SourceSheet | undefined {
  return room.sourceSheets.find((sheet) => sheet.id === sheetId);
}

export function getMaterialName(materialId: MaterialId, project: ProjectData = osbProject): string {
  return project.materials[materialId].name;
}

export function formatRubles(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}
