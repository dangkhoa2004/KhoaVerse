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
}

export const ZOOM = { min: 0.85, max: 1.15, step: 0.1 };
export const MAX_PITCH = 0.7;

export const initialControls: CoreControls = {
  yaw: 0.35,
  pitch: 0.12,
  zoom: 1,
  dragging: false,
  hovering: false,
  pointerX: 0,
  pointerY: 0,
  highlight: null,
};
