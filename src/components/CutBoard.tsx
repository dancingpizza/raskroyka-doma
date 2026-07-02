import type { ProjectData, Room, SourceSheet, SurfaceFilter } from "../types";
import { getRoomSheets } from "../domain/osbCalculations";

export function CutBoard({
  project,
  room,
  surfaceFilter,
  selectedPieceId,
  onSelectPiece
}: {
  project: ProjectData;
  room: Room;
  surfaceFilter: SurfaceFilter;
  selectedPieceId?: string;
  onSelectPiece: (pieceId: string) => void;
}) {
  const sheets = getRoomSheets(room, surfaceFilter);

  return (
    <section className="cut-panel">
      <div className="panel-title">
        <span>Листы и резы</span>
        <strong>{sheets.length} схем</strong>
      </div>

      <div className="cut-sheet-list">
        {sheets.map((sheet) => (
          <SheetBoard
            key={sheet.id}
            project={project}
            sheet={sheet}
            selectedPieceId={selectedPieceId}
            onSelectPiece={onSelectPiece}
          />
        ))}
      </div>
    </section>
  );
}

function SheetBoard({
  project,
  sheet,
  selectedPieceId,
  onSelectPiece
}: {
  project: ProjectData;
  sheet: SourceSheet;
  selectedPieceId?: string;
  onSelectPiece: (pieceId: string) => void;
}) {
  const material = project.materials[sheet.materialId];
  const boardWidth = sheet.surface === "walls" ? material.sheetHeightMm : material.sheetWidthMm;
  const boardHeight = sheet.surface === "walls" ? material.sheetWidthMm : material.sheetHeightMm;

  return (
    <article className="sheet-board">
      <div className="sheet-board-header">
        <span className="sheet-color" style={{ background: sheet.color }} />
        <div>
          <strong>{sheet.label}</strong>
          <span>{sheet.usage}</span>
        </div>
        <small>{material.thicknessMm} мм</small>
      </div>

      <div className="sheet-canvas" style={{ aspectRatio: `${boardWidth} / ${boardHeight}` }}>
        {sheet.pieces.map((piece) => {
          const selected = selectedPieceId === piece.id;
          return (
            <button
              type="button"
              key={piece.id}
              className={piece.offcut ? "sheet-piece offcut" : selected ? "sheet-piece selected" : "sheet-piece"}
              style={{
                left: `${(piece.sourceX / boardWidth) * 100}%`,
                top: `${(piece.sourceY / boardHeight) * 100}%`,
                width: `${(piece.widthMm / boardWidth) * 100}%`,
                height: `${(piece.heightMm / boardHeight) * 100}%`,
                background: piece.offcut ? "repeating-linear-gradient(135deg, #f1f1ed 0 7px, #dfdfd7 7px 14px)" : sheet.color
              }}
              onMouseEnter={() => !piece.offcut && onSelectPiece(piece.id)}
              onClick={() => !piece.offcut && onSelectPiece(piece.id)}
              data-testid={`piece-${piece.id}`}
              aria-label={`${sheet.label} ${piece.label} ${piece.destination}`}
            >
              <span>{piece.label}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
