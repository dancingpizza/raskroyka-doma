import type {
  CutPiece,
  HorizontalPlacement,
  Material,
  MaterialId,
  ProjectData,
  Room,
  RoomId,
  SourceSheet,
  SurfaceKind,
  WallPlacement,
  WallRun
} from "../types";

const materials: Record<MaterialId, Material> = {
  osb11: {
    id: "osb11",
    name: "ОСП-3 Ultralam 11 мм",
    article: "18693677",
    thicknessMm: 11,
    sheetWidthMm: 2500,
    sheetHeightMm: 1250,
    unitPriceRub: 872
  },
  osb8: {
    id: "osb8",
    name: "ОСП-3 Ultralam 8 мм",
    article: "18693669",
    thicknessMm: 8,
    sheetWidthMm: 2500,
    sheetHeightMm: 1250,
    unitPriceRub: 704
  }
};

const palette = [
  "#00a7a5",
  "#f4c430",
  "#ff5a36",
  "#4d7cff",
  "#8cc63f",
  "#e04f9f",
  "#00b894",
  "#ff9f1c",
  "#7c5cff",
  "#2ec4b6",
  "#ff6b6b",
  "#3a86ff",
  "#b8f23c",
  "#ef476f",
  "#118ab2",
  "#ffd166"
];

function piece(
  sheetId: string,
  id: string,
  label: string,
  widthMm: number,
  heightMm: number,
  sourceX: number,
  sourceY: number,
  surface: SurfaceKind,
  destination: string,
  offcut = false
): CutPiece {
  return {
    id,
    sheetId,
    label,
    widthMm,
    heightMm,
    sourceX,
    sourceY,
    surface,
    destination,
    offcut
  };
}

function sheet(
  id: string,
  roomId: RoomId,
  materialId: MaterialId,
  label: string,
  color: string,
  surface: SurfaceKind,
  usage: string,
  pieces: CutPiece[]
): SourceSheet {
  return { id, roomId, materialId, label, color, surface, usage, pieces };
}

function hPlacement(
  id: string,
  pieceId: string,
  sheetId: string,
  label: string,
  surface: "floor" | "ceiling",
  xMm: number,
  zMm: number,
  widthMm: number,
  depthMm: number,
  elevationMm: number
): HorizontalPlacement {
  return {
    id,
    pieceId,
    sheetId,
    label,
    kind: "horizontal",
    surface,
    xMm,
    zMm,
    widthMm,
    depthMm,
    elevationMm
  };
}

function wPlacement(
  id: string,
  pieceId: string,
  sheetId: string,
  label: string,
  wallRunId: string,
  offsetMm: number,
  lengthMm: number,
  heightMm: number
): WallPlacement {
  return {
    id,
    pieceId,
    sheetId,
    label,
    kind: "wall",
    surface: "walls",
    wallRunId,
    offsetMm,
    lengthMm,
    heightMm
  };
}

function makeCinemaRoom(): Room {
  const sheets = [
    sheet("cin-f1", "cinema", "osb11", "C1", palette[0], "floor", "Пол: целый лист", [
      piece("cin-f1", "cin-f1-a", "2500x1250", 2500, 1250, 0, 0, "floor", "Ряд 1")
    ]),
    sheet("cin-f2", "cinema", "osb11", "C2", palette[1], "floor", "Пол: целый лист", [
      piece("cin-f2", "cin-f2-a", "2500x1250", 2500, 1250, 0, 0, "floor", "Ряд 2")
    ]),
    sheet("cin-f3", "cinema", "osb11", "C3", palette[2], "floor", "Пол: целый лист", [
      piece("cin-f3", "cin-f3-a", "2500x1250", 2500, 1250, 0, 0, "floor", "Ряд 3")
    ]),
    sheet("cin-f4", "cinema", "osb11", "C4", palette[3], "floor", "Пол: добор", [
      piece("cin-f4", "cin-f4-a", "2500x210", 2500, 210, 0, 0, "floor", "Доборный ряд"),
      piece("cin-f4", "cin-f4-offcut", "остаток 2500x1040", 2500, 1040, 0, 210, "floor", "Остаток", true)
    ])
  ];

  const placements = [
    hPlacement("cin-f1-place", "cin-f1-a", "cin-f1", "C1 2500x1250", "floor", 20, 0, 2500, 1250, 0),
    hPlacement("cin-f2-place", "cin-f2-a", "cin-f2", "C2 2500x1250", "floor", 20, 1250, 2500, 1250, 0),
    hPlacement("cin-f3-place", "cin-f3-a", "cin-f3", "C3 2500x1250", "floor", 20, 2500, 2500, 1250, 0),
    hPlacement("cin-f4-place", "cin-f4-a", "cin-f4", "C4 2500x210", "floor", 20, 3750, 2500, 210, 0)
  ];

  return {
    id: "cinema",
    name: "Кинозал — 1 этаж",
    shortName: "Кинозал",
    dimensionsLabel: "2.54 x 3.96 м, пол",
    floorPlan: { type: "rect", widthMm: 2540, depthMm: 3960 },
    heightMm: 2350,
    materialNeeds: [
      {
        id: "cinema-floor-osb11",
        materialId: "osb11",
        sheetCount: 4,
        surfaces: ["floor"],
        label: "Кинозал, пол"
      }
    ],
    sourceSheets: sheets,
    wallRuns: [],
    placements,
    notes: [
      "Комната почти совпадает с листом по ширине; остаётся технологический зазор под плинтус.",
      "Зазоры: 10 мм от стен, 2-3 мм между листами."
    ]
  };
}

function corridorWallRuns(): WallRun[] {
  return [
    { id: "a", label: "A — нижняя 5900 мм", start: { xMm: 0, zMm: 0 }, end: { xMm: 5900, zMm: 0 }, heightMm: 2350 },
    { id: "b", label: "B — правая 4600 мм", start: { xMm: 5900, zMm: 0 }, end: { xMm: 5900, zMm: 4600 }, heightMm: 2350 },
    { id: "c", label: "C — верхняя 1500 мм", start: { xMm: 5900, zMm: 4600 }, end: { xMm: 4400, zMm: 4600 }, heightMm: 2350 },
    { id: "d", label: "D — левая короткая 1700 мм", start: { xMm: 0, zMm: 0 }, end: { xMm: 0, zMm: 1700 }, heightMm: 2350 }
  ];
}

function makeCorridorSurfaceSheets(prefix: string, materialId: MaterialId, surface: "floor" | "ceiling", elevationMm: number) {
  const roomId: RoomId = "corridor";
  const labelPrefix = surface === "floor" ? "F" : "C";
  const sheets = [
    sheet(`${prefix}-1`, roomId, materialId, `${labelPrefix}1`, palette[0], surface, "Нижний ряд слева", [
      piece(`${prefix}-1`, `${prefix}-1-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Низ слева")
    ]),
    sheet(`${prefix}-2`, roomId, materialId, `${labelPrefix}2`, palette[1], surface, "Нижний ряд центр", [
      piece(`${prefix}-2`, `${prefix}-2-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Низ центр")
    ]),
    sheet(`${prefix}-3`, roomId, materialId, `${labelPrefix}3`, palette[2], surface, "Доборы 900 и 1500", [
      piece(`${prefix}-3`, `${prefix}-3-a`, "900x1250", 900, 1250, 0, 0, surface, "Низ справа"),
      piece(`${prefix}-3`, `${prefix}-3-b`, "900x450", 900, 450, 900, 0, surface, "Добор нижней части"),
      piece(`${prefix}-3`, `${prefix}-3-c`, "1500x400", 1500, 400, 900, 450, surface, "Верх правой части")
    ]),
    sheet(`${prefix}-4`, roomId, materialId, `${labelPrefix}4`, palette[3], surface, "Развернутый лист", [
      piece(`${prefix}-4`, `${prefix}-4-a`, "1250x2500", 2500, 1250, 0, 0, surface, "Правая часть, развернут")
    ]),
    sheet(`${prefix}-5`, roomId, materialId, `${labelPrefix}5`, palette[4], surface, "Полосы 450 и 250", [
      piece(`${prefix}-5`, `${prefix}-5-a`, "2500x450", 2500, 450, 0, 0, surface, "Добор слева"),
      piece(`${prefix}-5`, `${prefix}-5-b`, "2500x450", 2500, 450, 0, 450, surface, "Добор центр"),
      piece(`${prefix}-5`, `${prefix}-5-c`, "250x2500", 2500, 250, 0, 900, surface, "Узкая полоса у стены"),
      piece(`${prefix}-5`, `${prefix}-5-offcut`, "остаток 2500x100", 2500, 100, 0, 1150, surface, "Остаток", true)
    ])
  ];

  const placements = [
    hPlacement(`${prefix}-1-place`, `${prefix}-1-a`, `${prefix}-1`, `${labelPrefix}1 2500x1250`, surface, 0, 0, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-2-place`, `${prefix}-2-a`, `${prefix}-2`, `${labelPrefix}2 2500x1250`, surface, 2500, 0, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-3a-place`, `${prefix}-3-a`, `${prefix}-3`, `${labelPrefix}3 900x1250`, surface, 5000, 0, 900, 1250, elevationMm),
    hPlacement(`${prefix}-5a-place`, `${prefix}-5-a`, `${prefix}-5`, `${labelPrefix}5 2500x450`, surface, 0, 1250, 2500, 450, elevationMm),
    hPlacement(`${prefix}-5b-place`, `${prefix}-5-b`, `${prefix}-5`, `${labelPrefix}5 2500x450`, surface, 2500, 1250, 2500, 450, elevationMm),
    hPlacement(`${prefix}-3b-place`, `${prefix}-3-b`, `${prefix}-3`, `${labelPrefix}3 900x450`, surface, 5000, 1250, 900, 450, elevationMm),
    hPlacement(`${prefix}-4-place`, `${prefix}-4-a`, `${prefix}-4`, `${labelPrefix}4 1250x2500`, surface, 4400, 1700, 1250, 2500, elevationMm),
    hPlacement(`${prefix}-5c-place`, `${prefix}-5-c`, `${prefix}-5`, `${labelPrefix}5 250x2500`, surface, 5650, 1700, 250, 2500, elevationMm),
    hPlacement(`${prefix}-3c-place`, `${prefix}-3-c`, `${prefix}-3`, `${labelPrefix}3 1500x400`, surface, 4400, 4200, 1500, 400, elevationMm)
  ];

  return { sheets, placements };
}

function makeCorridorWallSheets() {
  const roomId: RoomId = "corridor";
  const height = 2350;
  const defs = [
    ["cw-1", "W1", palette[5], [["cw-1-a", "1250", 1250, 0, 0, "A"]]],
    ["cw-2", "W2", palette[6], [["cw-2-a", "1250", 1250, 0, 0, "A"]]],
    ["cw-3", "W3", palette[7], [["cw-3-a", "1250", 1250, 0, 0, "A"]]],
    ["cw-4", "W4", palette[8], [["cw-4-a", "1250", 1250, 0, 0, "A"]]],
    ["cw-5", "W5", palette[9], [["cw-5-a", "900", 900, 0, 0, "A"], ["cw-5-b", "350", 350, 900, 0, "B"]]],
    ["cw-6", "W6", palette[10], [["cw-6-a", "1250", 1250, 0, 0, "B"]]],
    ["cw-7", "W7", palette[11], [["cw-7-a", "1250", 1250, 0, 0, "B"]]],
    ["cw-8", "W8", palette[12], [["cw-8-a", "1250", 1250, 0, 0, "B"]]],
    ["cw-9", "W9", palette[13], [["cw-9-a", "500", 500, 0, 0, "B"], ["cw-9-b", "750", 750, 500, 0, "C"]]],
    ["cw-10", "W10", palette[14], [["cw-10-a", "750", 750, 0, 0, "C"], ["cw-10-b", "500", 500, 750, 0, "D"]]],
    ["cw-11", "W11", palette[15], [["cw-11-a", "1200", 1200, 0, 0, "D"], ["cw-11-offcut", "50", 50, 1200, 0, "Остаток", true]]]
  ] as const;

  const sheets = defs.map(([id, label, color, pieces]) =>
    sheet(
      id,
      roomId,
      "osb8",
      label,
      color,
      "walls",
      "Красные стены коридора",
      pieces.map(([pieceId, pieceLabel, width, sourceX, sourceY, destination, offcut]) =>
        piece(id, pieceId, `${pieceLabel}x2350`, width, height, sourceX, sourceY, "walls", destination, Boolean(offcut))
      )
    )
  );

  const placements = [
    wPlacement("cw-1-place", "cw-1-a", "cw-1", "W1 1250", "a", 0, 1250, height),
    wPlacement("cw-2-place", "cw-2-a", "cw-2", "W2 1250", "a", 1250, 1250, height),
    wPlacement("cw-3-place", "cw-3-a", "cw-3", "W3 1250", "a", 2500, 1250, height),
    wPlacement("cw-4-place", "cw-4-a", "cw-4", "W4 1250", "a", 3750, 1250, height),
    wPlacement("cw-5a-place", "cw-5-a", "cw-5", "W5 900", "a", 5000, 900, height),
    wPlacement("cw-5b-place", "cw-5-b", "cw-5", "W5 350", "b", 0, 350, height),
    wPlacement("cw-6-place", "cw-6-a", "cw-6", "W6 1250", "b", 350, 1250, height),
    wPlacement("cw-7-place", "cw-7-a", "cw-7", "W7 1250", "b", 1600, 1250, height),
    wPlacement("cw-8-place", "cw-8-a", "cw-8", "W8 1250", "b", 2850, 1250, height),
    wPlacement("cw-9a-place", "cw-9-a", "cw-9", "W9 500", "b", 4100, 500, height),
    wPlacement("cw-9b-place", "cw-9-b", "cw-9", "W9 750", "c", 0, 750, height),
    wPlacement("cw-10a-place", "cw-10-a", "cw-10", "W10 750", "c", 750, 750, height),
    wPlacement("cw-10b-place", "cw-10-b", "cw-10", "W10 500", "d", 0, 500, height),
    wPlacement("cw-11-place", "cw-11-a", "cw-11", "W11 1200", "d", 500, 1200, height)
  ];

  return { sheets, placements };
}

function makeCorridorRoom(): Room {
  const floor = makeCorridorSurfaceSheets("cf", "osb11", "floor", 0);
  const ceiling = makeCorridorSurfaceSheets("cc", "osb8", "ceiling", 2350);
  const walls = makeCorridorWallSheets();

  return {
    id: "corridor",
    name: "Г-образный коридор — 1 этаж",
    shortName: "Г-образный коридор",
    dimensionsLabel: "5.9 x 1.7 м + 1.5 x 2.9 м, высота 2.35 м",
    floorPlan: {
      type: "l-shape",
      widthMm: 5900,
      depthMm: 4600,
      lowerWidthMm: 5900,
      lowerDepthMm: 1700,
      rightWidthMm: 1500,
      rightDepthMm: 2900
    },
    heightMm: 2350,
    materialNeeds: [
      { id: "corridor-floor-osb11", materialId: "osb11", sheetCount: 5, surfaces: ["floor"], label: "Коридор, пол" },
      { id: "corridor-ceiling-osb8", materialId: "osb8", sheetCount: 5, surfaces: ["ceiling"], label: "Коридор, потолок" },
      { id: "corridor-walls-osb8", materialId: "osb8", sheetCount: 11, surfaces: ["walls"], label: "Коридор, красные стены" }
    ],
    sourceSheets: [...floor.sheets, ...ceiling.sheets, ...walls.sheets],
    wallRuns: corridorWallRuns(),
    placements: [...floor.placements, ...ceiling.placements, ...walls.placements],
    notes: [
      "Площадь пола и потолка: 14.38 м2.",
      "Красные стены: 13.7 пог. м x 2.35 м = 32.20 м2 без вычета проемов.",
      "Для потолка из 8 мм OSB нужна обрешетка с шагом около 400 мм.",
      "Узкую полосу 250x2500 лучше ставить у стены."
    ]
  };
}

function makeSecondFloorSurfaceSheets(prefix: string, surface: "floor" | "ceiling", elevationMm: number) {
  const roomId: RoomId = "secondFloor";
  const labelPrefix = surface === "floor" ? "F" : "C";
  const sheets = [
    sheet(`${prefix}-1`, roomId, "osb8", `${labelPrefix}1`, palette[0], surface, "Целый лист", [
      piece(`${prefix}-1`, `${prefix}-1-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Ряд 1 слева")
    ]),
    sheet(`${prefix}-2`, roomId, "osb8", `${labelPrefix}2`, palette[1], surface, "Целый лист", [
      piece(`${prefix}-2`, `${prefix}-2-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Ряд 1 центр")
    ]),
    sheet(`${prefix}-3`, roomId, "osb8", `${labelPrefix}3`, palette[2], surface, "Целый лист", [
      piece(`${prefix}-3`, `${prefix}-3-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Ряд 2 слева")
    ]),
    sheet(`${prefix}-4`, roomId, "osb8", `${labelPrefix}4`, palette[3], surface, "Целый лист", [
      piece(`${prefix}-4`, `${prefix}-4-a`, "2500x1250", 2500, 1250, 0, 0, surface, "Ряд 2 центр")
    ]),
    sheet(`${prefix}-5`, roomId, "osb8", `${labelPrefix}5`, palette[4], surface, "Рез 2500x1000", [
      piece(`${prefix}-5`, `${prefix}-5-a`, "2500x1000", 2500, 1000, 0, 0, surface, "Ряд 3 слева"),
      piece(`${prefix}-5`, `${prefix}-5-offcut`, "остаток 2500x250", 2500, 250, 0, 1000, surface, "Остаток", true)
    ]),
    sheet(`${prefix}-6`, roomId, "osb8", `${labelPrefix}6`, palette[5], surface, "Рез 2500x1000", [
      piece(`${prefix}-6`, `${prefix}-6-a`, "2500x1000", 2500, 1000, 0, 0, surface, "Ряд 3 центр"),
      piece(`${prefix}-6`, `${prefix}-6-offcut`, "остаток 2500x250", 2500, 250, 0, 1000, surface, "Остаток", true)
    ]),
    sheet(`${prefix}-7`, roomId, "osb8", `${labelPrefix}7`, palette[6], surface, "Три добора 750", [
      piece(`${prefix}-7`, `${prefix}-7-a`, "750x1250", 750, 1250, 0, 0, surface, "Ряд 1 справа"),
      piece(`${prefix}-7`, `${prefix}-7-b`, "750x1250", 750, 1250, 750, 0, surface, "Ряд 2 справа"),
      piece(`${prefix}-7`, `${prefix}-7-c`, "750x1000", 750, 1000, 1500, 0, surface, "Ряд 3 справа"),
      piece(`${prefix}-7`, `${prefix}-7-offcut`, "остаток 750x250", 750, 250, 1500, 1000, surface, "Остаток", true)
    ])
  ];

  const placements = [
    hPlacement(`${prefix}-1-place`, `${prefix}-1-a`, `${prefix}-1`, `${labelPrefix}1 2500x1250`, surface, 0, 0, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-2-place`, `${prefix}-2-a`, `${prefix}-2`, `${labelPrefix}2 2500x1250`, surface, 2500, 0, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-7a-place`, `${prefix}-7-a`, `${prefix}-7`, `${labelPrefix}7 750x1250`, surface, 5000, 0, 750, 1250, elevationMm),
    hPlacement(`${prefix}-3-place`, `${prefix}-3-a`, `${prefix}-3`, `${labelPrefix}3 2500x1250`, surface, 0, 1250, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-4-place`, `${prefix}-4-a`, `${prefix}-4`, `${labelPrefix}4 2500x1250`, surface, 2500, 1250, 2500, 1250, elevationMm),
    hPlacement(`${prefix}-7b-place`, `${prefix}-7-b`, `${prefix}-7`, `${labelPrefix}7 750x1250`, surface, 5000, 1250, 750, 1250, elevationMm),
    hPlacement(`${prefix}-5-place`, `${prefix}-5-a`, `${prefix}-5`, `${labelPrefix}5 2500x1000`, surface, 0, 2500, 2500, 1000, elevationMm),
    hPlacement(`${prefix}-6-place`, `${prefix}-6-a`, `${prefix}-6`, `${labelPrefix}6 2500x1000`, surface, 2500, 2500, 2500, 1000, elevationMm),
    hPlacement(`${prefix}-7c-place`, `${prefix}-7-c`, `${prefix}-7`, `${labelPrefix}7 750x1000`, surface, 5000, 2500, 750, 1000, elevationMm)
  ];

  return { sheets, placements };
}

function secondFloorWallRuns(): WallRun[] {
  return [
    { id: "a", label: "A — 5750 мм", start: { xMm: 0, zMm: 0 }, end: { xMm: 5750, zMm: 0 }, heightMm: 2000 },
    { id: "b", label: "B — 3500 мм", start: { xMm: 5750, zMm: 0 }, end: { xMm: 5750, zMm: 3500 }, heightMm: 2000 },
    { id: "c", label: "C — 5750 мм", start: { xMm: 5750, zMm: 3500 }, end: { xMm: 0, zMm: 3500 }, heightMm: 2000 },
    { id: "d", label: "D — 3500 мм", start: { xMm: 0, zMm: 3500 }, end: { xMm: 0, zMm: 0 }, heightMm: 2000 }
  ];
}

function makeSecondFloorWallSheets() {
  const roomId: RoomId = "secondFloor";
  const height = 2000;
  const widthBySheet = [1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250, 1250];
  const sheets = widthBySheet.map((width, index) => {
    const number = index + 1;
    const id = `sw-${number}`;
    const baseLabel = `W${number}`;
    if (number === 5) {
      return sheet(id, roomId, "osb8", baseLabel, palette[index % palette.length], "walls", "Разрез 750 + 500", [
        piece(id, `${id}-a`, "2000x750", 750, height, 0, 0, "walls", "Стена A"),
        piece(id, `${id}-b`, "2000x500", 500, height, 750, 0, "walls", "Стена B")
      ]);
    }
    if (number === 8) {
      return sheet(id, roomId, "osb8", baseLabel, palette[index % palette.length], "walls", "Разрез 500 + 750", [
        piece(id, `${id}-a`, "2000x500", 500, height, 0, 0, "walls", "Стена B"),
        piece(id, `${id}-b`, "2000x750", 750, height, 500, 0, "walls", "Стена C")
      ]);
    }
    if (number === 15) {
      return sheet(id, roomId, "osb8", baseLabel, palette[index % palette.length], "walls", "Рез 2000x1000", [
        piece(id, `${id}-a`, "2000x1000", 1000, height, 0, 0, "walls", "Стена D"),
        piece(id, `${id}-offcut`, "остаток 2000x250", 250, height, 1000, 0, "walls", "Остаток", true)
      ]);
    }
    return sheet(id, roomId, "osb8", baseLabel, palette[index % palette.length], "walls", "Подрезка высоты до 2000", [
      piece(id, `${id}-a`, `2000x${width}`, width, height, 0, 0, "walls", "Стены второго этажа"),
      piece(id, `${id}-top-offcut`, "верхний обрезок 500x1250", 1250, 500, 0, 2000, "walls", "Остаток", true)
    ]);
  });

  const placements = [
    wPlacement("sw-1-place", "sw-1-a", "sw-1", "W1 1250", "a", 0, 1250, height),
    wPlacement("sw-2-place", "sw-2-a", "sw-2", "W2 1250", "a", 1250, 1250, height),
    wPlacement("sw-3-place", "sw-3-a", "sw-3", "W3 1250", "a", 2500, 1250, height),
    wPlacement("sw-4-place", "sw-4-a", "sw-4", "W4 1250", "a", 3750, 1250, height),
    wPlacement("sw-5a-place", "sw-5-a", "sw-5", "W5 750", "a", 5000, 750, height),
    wPlacement("sw-5b-place", "sw-5-b", "sw-5", "W5 500", "b", 0, 500, height),
    wPlacement("sw-6-place", "sw-6-a", "sw-6", "W6 1250", "b", 500, 1250, height),
    wPlacement("sw-7-place", "sw-7-a", "sw-7", "W7 1250", "b", 1750, 1250, height),
    wPlacement("sw-8a-place", "sw-8-a", "sw-8", "W8 500", "b", 3000, 500, height),
    wPlacement("sw-8b-place", "sw-8-b", "sw-8", "W8 750", "c", 0, 750, height),
    wPlacement("sw-9-place", "sw-9-a", "sw-9", "W9 1250", "c", 750, 1250, height),
    wPlacement("sw-10-place", "sw-10-a", "sw-10", "W10 1250", "c", 2000, 1250, height),
    wPlacement("sw-11-place", "sw-11-a", "sw-11", "W11 1250", "c", 3250, 1250, height),
    wPlacement("sw-12-place", "sw-12-a", "sw-12", "W12 1250", "c", 4500, 1250, height),
    wPlacement("sw-13-place", "sw-13-a", "sw-13", "W13 1250", "d", 0, 1250, height),
    wPlacement("sw-14-place", "sw-14-a", "sw-14", "W14 1250", "d", 1250, 1250, height),
    wPlacement("sw-15-place", "sw-15-a", "sw-15", "W15 1000", "d", 2500, 1000, height)
  ];

  return { sheets, placements };
}

function makeSecondFloorRoom(): Room {
  const floor = makeSecondFloorSurfaceSheets("sf", "floor", 0);
  const ceiling = makeSecondFloorSurfaceSheets("sc", "ceiling", 2000);
  const walls = makeSecondFloorWallSheets();

  return {
    id: "secondFloor",
    name: "Второй этаж",
    shortName: "Второй этаж",
    dimensionsLabel: "5.75 x 3.5 м, высота 2.0 м",
    floorPlan: { type: "rect", widthMm: 5750, depthMm: 3500 },
    heightMm: 2000,
    materialNeeds: [
      { id: "second-floor-floor-osb8", materialId: "osb8", sheetCount: 7, surfaces: ["floor"], label: "Второй этаж, пол" },
      { id: "second-floor-ceiling-osb8", materialId: "osb8", sheetCount: 7, surfaces: ["ceiling"], label: "Второй этаж, потолок" },
      { id: "second-floor-walls-osb8", materialId: "osb8", sheetCount: 15, surfaces: ["walls"], label: "Второй этаж, стены" },
      { id: "second-floor-reserve-osb8", materialId: "osb8", sheetCount: 1, surfaces: ["walls"], label: "Второй этаж, запас" }
    ],
    sourceSheets: [...floor.sheets, ...ceiling.sheets, ...walls.sheets],
    wallRuns: secondFloorWallRuns(),
    placements: [...floor.placements, ...ceiling.placements, ...walls.placements],
    notes: [
      "Площадь пола: 20.13 м2; потолок повторяет раскрой пола.",
      "Стены: 37.0 м2 без вычета окон и дверей.",
      "Все стеновые листы сначала подрезаются по высоте 2500 -> 2000 мм.",
      "Для потолка лучше обрешетка с шагом около 400 мм."
    ]
  };
}

export const osbProject: ProjectData = {
  materials,
  rooms: [makeCinemaRoom(), makeCorridorRoom(), makeSecondFloorRoom()],
  screwGuidance: [
    "Полы: саморезы по дереву 4x35 или 4.2x35 мм, примерно 1200-1500 шт.",
    "Стены и потолки: саморезы 3.5x30, 4x30 или 4x35 мм, примерно 2000 шт.",
    "Практично купить около 3000-3500 саморезов с запасом."
  ]
};
