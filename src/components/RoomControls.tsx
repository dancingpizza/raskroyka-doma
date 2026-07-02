import type { Room, RoomId, SurfaceFilter, SurfaceKind } from "../types";

const surfaceLabels: Record<SurfaceKind | "all", string> = {
  all: "Все",
  floor: "Пол",
  ceiling: "Потолок",
  walls: "Стены"
};

export function RoomControls({
  rooms,
  selectedRoomId,
  selectedSurface,
  surfaceOptions,
  onRoomChange,
  onSurfaceChange
}: {
  rooms: Room[];
  selectedRoomId: RoomId;
  selectedSurface: SurfaceFilter;
  surfaceOptions: SurfaceKind[];
  onRoomChange: (roomId: RoomId) => void;
  onSurfaceChange: (surface: SurfaceFilter) => void;
}) {
  const availableSurfaces: SurfaceFilter[] = ["all", ...surfaceOptions];

  return (
    <section className="control-panel">
      <div className="panel-title">
        <span>Комнаты</span>
      </div>
      <div className="room-list" role="tablist" aria-label="Выбор комнаты">
        {rooms.map((room) => (
          <button
            key={room.id}
            className={room.id === selectedRoomId ? "room-button active" : "room-button"}
            type="button"
            role="tab"
            data-testid={`room-${room.id}`}
            aria-selected={room.id === selectedRoomId}
            onClick={() => onRoomChange(room.id)}
          >
            <strong>{room.shortName}</strong>
            <span>{room.dimensionsLabel}</span>
          </button>
        ))}
      </div>

      <div className="surface-controls" aria-label="Фильтр поверхностей">
        {availableSurfaces.map((surface) => (
          <button
            key={surface}
            className={surface === selectedSurface ? "surface-chip active" : "surface-chip"}
            type="button"
            data-testid={`surface-${surface}`}
            onClick={() => onSurfaceChange(surface)}
          >
            {surfaceLabels[surface]}
          </button>
        ))}
      </div>
    </section>
  );
}
