import type { Room, SurfaceFilter } from "../types";
import { getRoomSheets } from "../domain/osbCalculations";

export function Legend({
  room,
  surfaceFilter,
  selectedPieceId
}: {
  room: Room;
  surfaceFilter: SurfaceFilter;
  selectedPieceId?: string;
}) {
  const sheets = getRoomSheets(room, surfaceFilter);

  return (
    <section className="legend-panel">
      <div className="panel-title">
        <span>Цвета листов</span>
      </div>
      <div className="legend-list">
        {sheets.map((sheet) => {
          const active = selectedPieceId ? sheet.pieces.some((piece) => piece.id === selectedPieceId) : false;
          return (
            <div className={active ? "legend-row active" : "legend-row"} key={sheet.id}>
              <span className="legend-swatch" style={{ background: sheet.color }} />
              <div>
                <strong>{sheet.label}</strong>
                <span>{sheet.usage}</span>
              </div>
              <small>{sheet.pieces.filter((piece) => !piece.offcut).length} дет.</small>
            </div>
          );
        })}
      </div>
      <p className="kerf-note">Размеры без учета пропила диска и мелких монтажных зазоров; доборы резать по фактическому месту.</p>
    </section>
  );
}
