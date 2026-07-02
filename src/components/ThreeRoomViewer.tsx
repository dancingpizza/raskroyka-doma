import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createRenderPanels, getRoomBounds } from "../domain/geometry";
import type { Placement, Room, SurfaceFilter } from "../types";

export function ThreeRoomViewer({
  room,
  surfaceFilter,
  selectedPieceId,
  onSelectPiece
}: {
  room: Room;
  surfaceFilter: SurfaceFilter;
  selectedPieceId?: string;
  onSelectPiece: (pieceId: string) => void;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const resetRef = useRef<(() => void) | null>(null);
  const visiblePlacements = useMemo(
    () => room.placements.filter((placement) => surfaceFilter === "all" || placement.surface === surfaceFilter),
    [room, surfaceFilter]
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const bounds = getRoomBounds(room);
    const width = host.clientWidth || 900;
    const height = host.clientHeight || 620;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "webgl-canvas";
    host.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(43, width / height, 0.05, 100);
    const maxPlanM = Math.max(bounds.widthMm, bounds.depthMm) / 1000;
    const heightM = bounds.heightMm / 1000;

    function setDefaultCamera() {
      camera.position.set(maxPlanM * 0.72, Math.max(2.7, heightM + 1.4), maxPlanM * 0.92);
      camera.lookAt(0, heightM * 0.38, 0);
    }

    setDefaultCamera();
    resetRef.current = setDefaultCamera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, heightM * 0.35, 0);
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 2.2;
    controls.maxDistance = 12;

    const ambient = new THREE.HemisphereLight(0xffffff, 0x4a4a4a, 2.6);
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-3, 6, 4);
    scene.add(ambient, key);

    const group = new THREE.Group();
    scene.add(group);

    const grid = new THREE.GridHelper(maxPlanM + 1, Math.max(8, Math.round(maxPlanM * 2)), 0x1a1a1a, 0xb8b8ad);
    grid.position.y = -0.018;
    group.add(grid);
    addRoomOutline(group, room);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const interactiveMeshes: THREE.Mesh[] = [];

    for (const panel of createRenderPanels(room, visiblePlacements)) {
      const geometry = new THREE.PlaneGeometry(panel.widthM, panel.heightM);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(panel.color),
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02,
        transparent: true,
        opacity: selectedPieceId === panel.pieceId ? 1 : 0.86,
        emissive: selectedPieceId === panel.pieceId ? new THREE.Color(0x222200) : new THREE.Color(0x000000),
        emissiveIntensity: selectedPieceId === panel.pieceId ? 0.55 : 0
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(panel.position.x, panel.position.y + (panel.surface === "floor" ? 0.008 : 0), panel.position.z);
      mesh.rotation.x = panel.rotationX;
      mesh.rotation.y = -panel.rotationY;
      mesh.userData = { pieceId: panel.pieceId };
      interactiveMeshes.push(mesh);
      group.add(mesh);

      const edgeGeometry = new THREE.EdgesGeometry(geometry);
      const edgeMaterial = new THREE.LineBasicMaterial({ color: selectedPieceId === panel.pieceId ? 0x111111 : 0x4b4b45 });
      const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
      edges.position.copy(mesh.position);
      edges.rotation.copy(mesh.rotation);
      group.add(edges);

      const label = makeLabelSprite(panel.label);
      label.position.copy(mesh.position);
      label.position.y += panel.kind === "wall" ? 0.05 : 0.045;
      group.add(label);
    }

    function pickPiece(event: PointerEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const [hit] = raycaster.intersectObjects(interactiveMeshes, false);
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
      if (hit?.object.userData.pieceId && event.type === "click") {
        onSelectPiece(hit.object.userData.pieceId);
      }
    }

    renderer.domElement.addEventListener("pointermove", pickPiece);
    renderer.domElement.addEventListener("click", pickPiece);

    const resizeObserver = new ResizeObserver(([entry]) => {
      const nextWidth = Math.max(320, Math.floor(entry.contentRect.width));
      const nextHeight = Math.max(360, Math.floor(entry.contentRect.height));
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    });
    resizeObserver.observe(host);

    let frame = 0;
    function animate() {
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", pickPiece);
      renderer.domElement.removeEventListener("click", pickPiece);
      controls.dispose();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) {
          material.forEach((item) => item.dispose());
        } else {
          material?.dispose();
        }
      });
      renderer.dispose();
      resetRef.current = null;
    };
  }, [room, selectedPieceId, surfaceFilter, visiblePlacements, onSelectPiece]);

  return (
    <div className="viewer-wrap">
      <div ref={hostRef} className="three-host" data-testid="three-host" aria-label="WebGL 3D укладка OSB" />
      <button className="reset-camera" type="button" onClick={() => resetRef.current?.()}>
        Сброс камеры
      </button>
    </div>
  );
}

function addRoomOutline(group: THREE.Group, room: Room) {
  const bounds = getRoomBounds(room);
  const y = 0.025;
  const points =
    room.floorPlan.type === "l-shape"
      ? [
          [0, 0],
          [room.floorPlan.widthMm, 0],
          [room.floorPlan.widthMm, room.floorPlan.depthMm],
          [room.floorPlan.widthMm - room.floorPlan.rightWidthMm, room.floorPlan.depthMm],
          [room.floorPlan.widthMm - room.floorPlan.rightWidthMm, room.floorPlan.lowerDepthMm],
          [0, room.floorPlan.lowerDepthMm],
          [0, 0]
        ]
      : [
          [0, 0],
          [room.floorPlan.widthMm, 0],
          [room.floorPlan.widthMm, room.floorPlan.depthMm],
          [0, room.floorPlan.depthMm],
          [0, 0]
        ];

  const vertices = points.map(([xMm, zMm]) => new THREE.Vector3((xMm - bounds.centerX) / 1000, y, (zMm - bounds.centerZ) / 1000));
  const geometry = new THREE.BufferGeometry().setFromPoints(vertices);
  const material = new THREE.LineBasicMaterial({ color: 0x111111, linewidth: 2 });
  group.add(new THREE.Line(geometry, material));
}

function makeLabelSprite(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "rgba(255, 255, 250, 0.92)";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#111111";
  context.lineWidth = 6;
  context.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);
  context.fillStyle = "#111111";
  context.font = "700 42px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 36);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.72, 0.18, 1);
  return sprite;
}
