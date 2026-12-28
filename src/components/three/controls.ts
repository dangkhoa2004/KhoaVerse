import { staticSatellites } from "./CoreFallback";
import type { OrbitId } from "./orbits";

/** Trạng thái tương tác, đổi liên tục nên giữ trong ref thay vì React state. */
export interface CoreControls {
  yaw: number;
  pitch: number;
  zoom: number;
  dragging: boolean;
  hovering: boolean;
  /** Vị trí con trỏ so với cửa sổ, từ -1 đến 1. */
  pointerX: number;
  pointerY: number;
  highlight: OrbitId | null;
  /** Đứng yên khi danh sách repository đang mở để các nhánh khớp với vệ tinh. */
  paused: boolean;
  /** Vị trí vệ tinh trong khung, từ 0 đến 1. Cảnh 3D cập nhật ở mỗi khung hình. */
  satellites: Record<OrbitId, { x: number; y: number }>;
}

/** Canvas rộng hơn khung 18% ở mỗi phía, xem CoreStage. */
export const BLEED = 0.18;

export const ZOOM = { min: 0.85, max: 1.15, step: 0.1 };
export const MAX_PITCH = 0.7;

export const createControls = (): CoreControls => ({
  yaw: 0.35,
  pitch: 0.12,
  zoom: 1,
  dragging: false,
  hovering: false,
  pointerX: 0,
  pointerY: 0,
  highlight: null,
  paused: false,
  satellites: structuredClone(staticSatellites),
});
