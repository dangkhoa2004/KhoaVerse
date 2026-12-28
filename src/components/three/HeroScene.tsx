"use client";

import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { CoreControls } from "./controls";
import { EnergyCore } from "./EnergyCore";

interface Props {
  controlsRef: RefObject<CoreControls>;
  invalidateRef: RefObject<() => void>;
  visible: boolean;
  lite: boolean;
  reducedMotion: boolean;
  onReady: () => void;
  onLost: () => void;
}

export default function HeroScene({ controlsRef, invalidateRef, visible, lite, reducedMotion, onReady, onLost }: Props) {
  const [maxDpr, setMaxDpr] = useState(1.5);

  return (
    <Canvas
      aria-hidden="true"
      frameloop={!visible ? "never" : reducedMotion ? "demand" : "always"}
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 9.5], fov: 46.4, near: 1, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // CoreStage nhận mọi thao tác. Canvas không bắt sự kiện nên trang vẫn cuộn bình thường.
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor onDecline={() => setMaxDpr(1)} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#e6ecff" />
      <pointLight position={[-5, -2, 3]} intensity={40} color="#8b5cf6" />
      <pointLight position={[5, -3, 2]} intensity={28} color="#22d3ee" />

      <Environment resolution={lite ? 64 : 128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#dfe7ff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={4} color="#8b5cf6" position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[5, 2, 1]} />
        <Lightformer form="rect" intensity={3.5} color="#22d3ee" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[5, 1.2, 1]} />
        <Lightformer form="ring" intensity={1.4} color="#ffffff" position={[1, 1, 6]} rotation-y={Math.PI} scale={2} />
      </Environment>

      <EnergyCore controlsRef={controlsRef} lite={lite} reducedMotion={reducedMotion} />
      <Lifecycle invalidateRef={invalidateRef} onReady={onReady} onLost={onLost} />
    </Canvas>
  );
}

/** Báo khi khung hình đầu đã vẽ và khi trình duyệt thu hồi WebGL context. */
function Lifecycle({ invalidateRef, onReady, onLost }: Pick<Props, "invalidateRef" | "onReady" | "onLost">) {
  const { gl, invalidate } = useThree();
  const frames = useRef(0);

  useFrame(() => {
    if (frames.current < 2) {
      frames.current += 1;
      if (frames.current === 2) onReady();
      else invalidate();
    }
  });

  useEffect(() => {
    invalidateRef.current = () => invalidate();
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [gl, invalidate, invalidateRef, onLost]);

  return null;
}
