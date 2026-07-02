export type MaterialId = "osb11" | "osb8";
export type RoomId = "cinema" | "corridor" | "secondFloor";
export type SurfaceKind = "floor" | "ceiling" | "walls";
export type SurfaceFilter = SurfaceKind | "all";

export interface Material {
  id: MaterialId;
  name: string;
  article: string;
  thicknessMm: number;
  sheetWidthMm: number;
  sheetHeightMm: number;
  unitPriceRub: number;
}

export interface RoomMaterialNeed {
  id: string;
  materialId: MaterialId;
  sheetCount: number;
  surfaces: SurfaceKind[];
  label: string;
}

export interface CutPiece {
  id: string;
  sheetId: string;
  label: string;
  widthMm: number;
  heightMm: number;
  sourceX: number;
  sourceY: number;
  surface: SurfaceKind;
  destination: string;
  offcut?: boolean;
}

export interface SourceSheet {
  id: string;
  roomId: RoomId;
  materialId: MaterialId;
  label: string;
  color: string;
  surface: SurfaceKind;
  usage: string;
  pieces: CutPiece[];
}

export interface Point2D {
  xMm: number;
  zMm: number;
}

export interface WallRun {
  id: string;
  label: string;
  start: Point2D;
  end: Point2D;
  heightMm: number;
}

export interface BasePlacement {
  id: string;
  pieceId: string;
  sheetId: string;
  label: string;
  surface: SurfaceKind;
}

export interface HorizontalPlacement extends BasePlacement {
  kind: "horizontal";
  surface: "floor" | "ceiling";
  xMm: number;
  zMm: number;
  widthMm: number;
  depthMm: number;
  elevationMm: number;
}

export interface WallPlacement extends BasePlacement {
  kind: "wall";
  surface: "walls";
  wallRunId: string;
  offsetMm: number;
  lengthMm: number;
  heightMm: number;
}

export type Placement = HorizontalPlacement | WallPlacement;

export interface Room {
  id: RoomId;
  name: string;
  shortName: string;
  dimensionsLabel: string;
  floorPlan:
    | { type: "rect"; widthMm: number; depthMm: number }
    | {
        type: "l-shape";
        widthMm: number;
        depthMm: number;
        lowerWidthMm: number;
        lowerDepthMm: number;
        rightWidthMm: number;
        rightDepthMm: number;
      };
  heightMm: number;
  materialNeeds: RoomMaterialNeed[];
  sourceSheets: SourceSheet[];
  wallRuns: WallRun[];
  placements: Placement[];
  notes: string[];
}

export interface ProjectData {
  materials: Record<MaterialId, Material>;
  rooms: Room[];
  screwGuidance: string[];
}

export interface MaterialTotal {
  article: string;
  sheetCount: number;
  totalPriceRub: number;
}

export interface ProjectTotals {
  materialTotals: Record<MaterialId, MaterialTotal>;
  sheetCount: number;
  totalPriceRub: number;
}
