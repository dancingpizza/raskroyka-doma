import { useMemo, useState } from "react";
import { Box, Hammer, Layers, MousePointer2, Rotate3D, Ruler, ShoppingCart } from "lucide-react";
import { osbProject } from "../data/osbProject";
import {
  findPiece,
  findSheet,
  formatRubles,
  getProjectTotals,
  getRoomById,
  getRoomMaterialTotals,
  getSurfaceOptions
} from "../domain/osbCalculations";
import type { RoomId, SurfaceFilter } from "../types";
import { CutBoard } from "./CutBoard";
import { Legend } from "./Legend";
import { PurchaseDashboard } from "./PurchaseDashboard";
import { RoomControls } from "./RoomControls";
import { ThreeRoomViewer } from "./ThreeRoomViewer";

const defaultRoomId: RoomId = "corridor";

export function App() {
  const [roomId, setRoomId] = useState<RoomId>(defaultRoomId);
  const [surfaceFilter, setSurfaceFilter] = useState<SurfaceFilter>("all");
  const [selectedPieceId, setSelectedPieceId] = useState<string | undefined>();

  const totals = useMemo(() => getProjectTotals(osbProject), []);
  const room = useMemo(() => getRoomById(roomId, osbProject), [roomId]);
  const surfaceOptions = useMemo(() => getSurfaceOptions(room), [room]);
  const roomMaterialTotals = useMemo(() => getRoomMaterialTotals(room, osbProject), [room]);
  const selectedPiece = selectedPieceId ? findPiece(room, selectedPieceId) : undefined;
  const selectedSheet = selectedPiece ? findSheet(room, selectedPiece.sheetId) : undefined;

  function handleRoomChange(nextRoomId: RoomId) {
    setRoomId(nextRoomId);
    setSurfaceFilter("all");
    setSelectedPieceId(undefined);
  }

  return (
    <main className="app-shell">
      <section className="top-strip" aria-label="Сводка проекта">
        <div className="brand-block">
          <div className="brand-mark">
            <Box aria-hidden="true" size={21} />
          </div>
          <div>
            <h1>Раскрой OSB</h1>
            <p>Закупка, резы и WebGL 3D укладка по комнатам</p>
          </div>
        </div>

        <div className="top-metrics" aria-label="Итоги закупки">
          <Metric icon={<ShoppingCart size={18} />} label="Купить" value={`${totals.sheetCount} листов`} />
          <Metric icon={<Ruler size={18} />} label="Сумма" value={formatRubles(totals.totalPriceRub)} />
          <Metric icon={<Layers size={18} />} label="ОСП 11 мм" value={`${totals.materialTotals.osb11.sheetCount} шт.`} />
          <Metric icon={<Hammer size={18} />} label="ОСП 8 мм" value={`${totals.materialTotals.osb8.sheetCount} шт.`} />
        </div>
      </section>

      <section className="workspace-grid">
        <aside className="left-rail" aria-label="Закупка и выбор комнаты">
          <RoomControls
            rooms={osbProject.rooms}
            selectedRoomId={roomId}
            selectedSurface={surfaceFilter}
            surfaceOptions={surfaceOptions}
            onRoomChange={handleRoomChange}
            onSurfaceChange={setSurfaceFilter}
          />

          <PurchaseDashboard
            project={osbProject}
            totals={totals}
            room={room}
            roomMaterialTotals={roomMaterialTotals}
          />
        </aside>

        <section className="viewer-column" aria-label="3D укладка">
          <div className="section-heading">
            <div>
              <span>3D укладка</span>
              <h2>{room.shortName}</h2>
            </div>
            <div className="viewer-hints" aria-label="Подсказки управления">
              <span>
                <Rotate3D size={16} /> orbit
              </span>
              <span>
                <MousePointer2 size={16} /> выбор листа
              </span>
            </div>
          </div>

          <ThreeRoomViewer
            room={room}
            surfaceFilter={surfaceFilter}
            selectedPieceId={selectedPieceId}
            onSelectPiece={setSelectedPieceId}
          />

          <div className="selected-piece" aria-live="polite">
            {selectedPiece && selectedSheet ? (
              <>
                <span className="piece-swatch" style={{ background: selectedSheet.color }} />
                <strong>
                  {selectedSheet.label}: {selectedPiece.label}
                </strong>
                <span>{selectedPiece.destination}</span>
                <span>{osbProject.materials[selectedSheet.materialId].name}</span>
              </>
            ) : (
              <>
                <span className="piece-swatch neutral" />
                <strong>Выберите цветную панель</strong>
                <span>Кликните лист в 3D или на карте реза, чтобы связать покупку, рез и место монтажа.</span>
              </>
            )}
          </div>
        </section>

        <aside className="right-rail" aria-label="Листы и резы">
          <CutBoard
            project={osbProject}
            room={room}
            surfaceFilter={surfaceFilter}
            selectedPieceId={selectedPieceId}
            onSelectPiece={setSelectedPieceId}
          />
          <Legend room={room} surfaceFilter={surfaceFilter} selectedPieceId={selectedPieceId} />
        </aside>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="metric">
      <span className="metric-icon">{icon}</span>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
