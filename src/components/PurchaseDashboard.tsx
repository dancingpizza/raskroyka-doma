import type { ProjectData, ProjectTotals, Room } from "../types";
import { formatRubles } from "../domain/osbCalculations";

export function PurchaseDashboard({
  project,
  totals,
  room,
  roomMaterialTotals
}: {
  project: ProjectData;
  totals: ProjectTotals;
  room: Room;
  roomMaterialTotals: Array<{
    id: string;
    label: string;
    sheetCount: number;
    totalPriceRub: number;
    material: ProjectData["materials"][keyof ProjectData["materials"]];
  }>;
}) {
  return (
    <section className="purchase-panel">
      <div className="panel-title">
        <span>Купить</span>
      </div>

      <div className="purchase-total">
        <strong>{formatRubles(totals.totalPriceRub)}</strong>
        <span>{totals.sheetCount} листов всего</span>
      </div>

      <div className="material-lines">
        {Object.values(project.materials).map((material) => {
          const materialTotal = totals.materialTotals[material.id];
          return (
            <div className="material-line" key={material.id}>
              <div>
                <strong>{material.name}</strong>
                <span>арт. {material.article} · 2500x1250 мм</span>
              </div>
              <div>
                <strong>{materialTotal.sheetCount} шт.</strong>
                <span>{formatRubles(materialTotal.totalPriceRub)}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="room-cost">
        <span>Выбранная комната</span>
        <h3>{room.shortName}</h3>
        {roomMaterialTotals.map((line) => (
          <div className="room-cost-line" key={line.id}>
            <span>{line.label}</span>
            <strong>
              {line.sheetCount} шт. · {formatRubles(line.totalPriceRub)}
            </strong>
          </div>
        ))}
      </div>

      <div className="note-block">
        {project.screwGuidance.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </section>
  );
}
