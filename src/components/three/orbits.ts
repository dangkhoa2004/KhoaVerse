export type OrbitId = "web" | "app" | "game";

export interface OrbitConfig {
  id: OrbitId;
  color: string;
  radius: number;
  /** Góc nghiêng của mặt phẳng quỹ đạo (radian, trục X, Y, Z). */
  tilt: [number, number, number];
  /** Tốc độ vệ tinh, radian mỗi giây. */
  speed: number;
  phase: number;
}

/** Ba vòng quỹ đạo là ba hướng quan tâm của Đăng Khoa. Dùng cho cả cảnh 3D lẫn hình tĩnh. */
export const orbits: OrbitConfig[] = [
  { id: "web", color: "#22d3ee", radius: 2.02, tilt: [1.2, 0.3, 0], speed: 0.42, phase: 0.4 },
  { id: "app", color: "#3b82f6", radius: 2.38, tilt: [1.75, -0.62, 0], speed: -0.32, phase: 2.6 },
  { id: "game", color: "#8b5cf6", radius: 2.72, tilt: [1.32, 0.86, 0], speed: 0.24, phase: 4.4 },
];
