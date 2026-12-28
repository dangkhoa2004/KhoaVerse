"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { readLevel } from "@/lib/audio";
import { BLEED, type CoreControls } from "./controls";
import { orbits, type OrbitConfig } from "./orbits";
import { createGlowTexture, createParticleGeometry, createShell, createTrailGeometry } from "./shell";

const damp = THREE.MathUtils.damp;

interface Props {
  controlsRef: RefObject<CoreControls>;
  lite: boolean;
  reducedMotion: boolean;
}

export function EnergyCore({ controlsRef, lite, reducedMotion }: Props) {
  const root = useRef<THREE.Group>(null);
  const crystal = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Sprite>(null);
  const particles = useRef<THREE.Points>(null);
  const view = useRef({ yaw: reducedMotion ? 0.35 : -0.55, pitch: 0, open: reducedMotion ? 0.24 : 0, time: 0 });

  const [shell] = useState(() => createShell());
  const [glowTexture] = useState(() => createGlowTexture());
  const [particleGeometry] = useState(() => createParticleGeometry(lite ? 70 : 200));

  useEffect(
    () => () => {
      shell.dispose();
      glowTexture.dispose();
      particleGeometry.dispose();
    },
    [shell, glowTexture, particleGeometry],
  );

  useFrame((state, rawDelta) => {
    const controls = controlsRef.current;
    const delta = Math.min(rawDelta, 0.05);
    const current = view.current;

    if (!reducedMotion && !controls.paused) {
      current.time += delta;
      if (!controls.dragging) controls.yaw += delta * 0.16;
    }

    if (controls.paused) return;

    const targetYaw = controls.yaw + (reducedMotion ? 0 : controls.pointerX * 0.28);
    const targetPitch = controls.pitch + (reducedMotion ? 0 : controls.pointerY * 0.16);
    // Khi bật nhạc, vỏ giáp và quầng sáng phập phồng theo âm lượng.
    const level = reducedMotion ? 0 : readLevel();
    const targetOpen = controls.hovering || controls.dragging ? 0.46 : 0.24 + level * 0.55;

    current.yaw = damp(current.yaw, targetYaw, 5, delta);
    current.pitch = damp(current.pitch, targetPitch, 5, delta);
    current.open = damp(current.open, targetOpen, level > 0 ? 9 : 3.2, delta);
    shell.update(current.time, current.open);

    if (root.current) {
      root.current.rotation.set(current.pitch, current.yaw, 0);
      root.current.scale.setScalar(damp(root.current.scale.x, controls.zoom, 6, delta));
    }
    if (crystal.current) crystal.current.rotation.set(current.time * 0.21, -current.time * 0.34, 0);
    if (glow.current) glow.current.scale.setScalar(3.1 + current.open * 4 + level * 1.6 + Math.sin(current.time * 1.1) * 0.08);
    if (particles.current) particles.current.rotation.y = -current.time * 0.03;

    // Ở chế độ giảm chuyển động, canvas chỉ vẽ khi cần. Xin thêm khung hình đến khi mô hình đứng yên.
    if (reducedMotion) {
      const unsettled =
        Math.abs(current.yaw - targetYaw) > 0.001 ||
        Math.abs(current.pitch - targetPitch) > 0.001 ||
        Math.abs(current.open - targetOpen) > 0.001 ||
        Math.abs((root.current?.scale.x ?? controls.zoom) - controls.zoom) > 0.001;
      if (unsettled) state.invalidate();
    }
  });

  return (
    <group ref={root}>
      <mesh geometry={shell.plateGeometry} material={shell.plateMaterial} />
      <mesh geometry={shell.rimGeometry} material={shell.rimMaterial} />

      <mesh ref={crystal}>
        <icosahedronGeometry args={[0.82, 0]} />
        <meshPhysicalMaterial
          color="#7c6bff"
          emissive="#5b2ff0"
          emissiveIntensity={1.5}
          metalness={0.1}
          roughness={0.12}
          clearcoat={1}
          flatShading
        />
      </mesh>
      <sprite ref={glow}>
        <spriteMaterial map={glowTexture} color="#7c5cff" blending={THREE.AdditiveBlending} depthWrite={false} transparent opacity={0.75} />
      </sprite>
      <pointLight color="#9d7bff" intensity={22} distance={5} decay={2} />

      {orbits.map((orbit) => (
        <Orbit key={orbit.id} orbit={orbit} controlsRef={controlsRef} reducedMotion={reducedMotion} lite={lite} />
      ))}

      <points ref={particles} geometry={particleGeometry}>
        <pointsMaterial
          map={glowTexture}
          size={0.15}
          vertexColors
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

interface OrbitProps {
  orbit: OrbitConfig;
  controlsRef: RefObject<CoreControls>;
  reducedMotion: boolean;
  lite: boolean;
}

/** Một vòng kim loại, vệ tinh và vệt sáng của nó. */
function Orbit({ orbit, controlsRef, reducedMotion, lite }: OrbitProps) {
  const spinner = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const [projected] = useState(() => new THREE.Vector3());
  const trailMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const [trail] = useState(() => createTrailGeometry(orbit.radius, 1.7, orbit.speed > 0 ? 1 : -1));

  useEffect(() => () => trail.dispose(), [trail]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const { highlight, paused, satellites } = controlsRef.current;
    const active = highlight === orbit.id;
    const dimmed = highlight !== null && !active;
    if (spinner.current && !reducedMotion && !paused) spinner.current.rotation.z += delta * orbit.speed;
    if (satellite.current) {
      satellite.current.scale.setScalar(damp(satellite.current.scale.x, active ? 1.75 : 1, 6, delta));
      satellite.current.getWorldPosition(projected).project(state.camera);
      const position = satellites[orbit.id];
      position.x = ((projected.x + 1) / 2) * (1 + BLEED * 2) - BLEED;
      position.y = ((1 - projected.y) / 2) * (1 + BLEED * 2) - BLEED;
    }
    if (trailMaterial.current) {
      trailMaterial.current.opacity = damp(trailMaterial.current.opacity, dimmed ? 0.15 : active ? 1 : 0.8, 6, delta);
    }
  });

  return (
    <group rotation={orbit.tilt}>
      {orbit.id === "web" ? (
        <SegmentedRing radius={orbit.radius} count={lite ? 36 : 54} />
      ) : (
        <mesh>
          <torusGeometry args={[orbit.radius, 0.022, 8, lite ? 96 : 160]} />
          <meshStandardMaterial color="#56618a" metalness={0.95} roughness={0.28} />
        </mesh>
      )}
      <group ref={spinner} rotation-z={orbit.phase}>
        <mesh geometry={trail}>
          <meshBasicMaterial
            ref={trailMaterial}
            color={orbit.color}
            vertexColors
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={satellite} position-x={orbit.radius}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial color={orbit.color} emissive={orbit.color} emissiveIntensity={0.55} metalness={0.4} roughness={0.25} flatShading />
        </mesh>
      </group>
    </group>
  );
}

/** Vòng gồm nhiều đốt kim loại, vẽ bằng một InstancedMesh. */
function SegmentedRing({ radius, count }: { radius: number; count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.z = angle;
      dummy.scale.set(i % 9 === 0 ? 1.9 : 1, 1, i % 9 === 0 ? 1.4 : 1);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [count, radius]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.055, (Math.PI * 2 * radius * 0.72) / count, 0.13]} />
      <meshStandardMaterial color="#3a4468" metalness={0.95} roughness={0.3} />
    </instancedMesh>
  );
}
