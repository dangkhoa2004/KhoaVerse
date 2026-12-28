import * as THREE from "three";
import { centroid, icosahedronFaces, lerp, normalize, scale, shrink, translate, type Triangle, type Vec3 } from "@/lib/icosahedron";

class GeometryWriter {
  private position: number[] = [];
  private direction: number[] = [];
  private seed: number[] = [];
  private color: number[] = [];

  triangle(points: Triangle, direction: Vec3, seed: number, color?: (p: Vec3) => THREE.Color) {
    for (const point of points) {
      this.position.push(...point);
      this.direction.push(...direction);
      this.seed.push(seed);
      if (color) this.color.push(...color(point).toArray());
    }
  }

  quad(a: Vec3, b: Vec3, c: Vec3, d: Vec3, direction: Vec3, seed: number, color?: (p: Vec3) => THREE.Color) {
    this.triangle([a, b, c], direction, seed, color);
    this.triangle([a, c, d], direction, seed, color);
  }

  build() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(this.position, 3));
    geometry.setAttribute("aDir", new THREE.Float32BufferAttribute(this.direction, 3));
    geometry.setAttribute("aSeed", new THREE.Float32BufferAttribute(this.seed, 1));
    if (this.color.length) geometry.setAttribute("color", new THREE.Float32BufferAttribute(this.color, 3));
    geometry.computeVertexNormals();
    return geometry;
  }
}

/** Các mặt để trống để nhìn thấy lõi khi mô hình xoay. */
const OPEN_FACES = new Set([1, 6, 10, 18]);
const EDGES = [[0, 1], [1, 2], [2, 0]] as const;

/**
 * Vỏ giáp gồm 16 tấm kim loại trên khối 20 mặt, mỗi tấm có viền phát sáng.
 * Tất cả gộp vào hai geometry nên chỉ tốn hai draw call. Shader đẩy từng tấm
 * dọc theo pháp tuyến để vỏ "mở" ra mà không cần cập nhật geometry.
 */
export function createShell(radius = 1.32) {
  const plates = new GeometryWriter();
  const rims = new GeometryWriter();
  const violet = new THREE.Color("#8b5cf6");
  const cyan = new THREE.Color("#22d3ee");
  const rimColor = (p: Vec3) => violet.clone().lerp(cyan, THREE.MathUtils.smoothstep(p[1] + p[0] * 0.5, -radius, radius));

  icosahedronFaces(radius).forEach((face, index) => {
    const normal = normalize(centroid(face));
    const seed = (index * 0.618) % 1;
    if (OPEN_FACES.has(index)) return;
    const outer = shrink(face, 0.88);
    const rimInner = shrink(face, 0.8);
    const lip = translate(shrink(face, 0.74), scale(normal, -0.05));
    const back = translate(shrink(face, 0.76), scale(normal, -0.17));

    plates.triangle(lip, normal, seed);
    plates.triangle([back[0], back[2], back[1]], normal, seed);
    for (const [i, j] of EDGES) {
      plates.quad(rimInner[i], rimInner[j], lip[j], lip[i], normal, seed);
      plates.quad(back[i], back[j], outer[j], outer[i], normal, seed);
      const middle = lerp(outer[i], outer[j], 0.5);
      const middleInner = lerp(rimInner[i], rimInner[j], 0.5);
      rims.quad(outer[i], middle, middleInner, rimInner[i], normal, seed, rimColor);
      rims.quad(middle, outer[j], rimInner[j], middleInner, normal, seed, rimColor);
    }
  });

  const uniforms = { uOpen: { value: 0 }, uTime: { value: 0 } };
  const patch = (material: THREE.Material) => {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 aDir;\nattribute float aSeed;\nuniform float uOpen;\nuniform float uTime;")
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\ntransformed += aDir * (uOpen * (0.55 + 0.75 * aSeed) + 0.018 * sin(uTime * 0.9 + aSeed * 6.2831));",
        );
    };
    return material;
  };

  const plateGeometry = plates.build();
  const rimGeometry = rims.build();
  const plateMaterial = patch(
    new THREE.MeshStandardMaterial({ color: "#4a5680", metalness: 0.88, roughness: 0.36, envMapIntensity: 1.7 }),
  );
  const rimMaterial = patch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide }));

  return {
    plateGeometry,
    plateMaterial,
    rimGeometry,
    rimMaterial,
    update(time: number, open: number) {
      uniforms.uTime.value = time;
      uniforms.uOpen.value = open;
    },
    dispose() {
      plateGeometry.dispose();
      plateMaterial.dispose();
      rimGeometry.dispose();
      rimMaterial.dispose();
    },
  };
}

/** Vệt sáng cong phía sau vệ tinh, mờ dần về đuôi. */
export function createTrailGeometry(radius: number, length: number, direction: 1 | -1) {
  const segments = 48;
  const geometry = new THREE.TorusGeometry(radius, 0.036, 6, segments, length);
  const position = geometry.attributes.position!;
  const colors = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) {
    const angle = Math.atan2(position.getY(i), position.getX(i));
    const strength = Math.pow(1 - THREE.MathUtils.clamp(angle / length, 0, 1), 1.8);
    colors.fill(strength, i * 3, i * 3 + 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  // Đuôi luôn nằm ngược chiều chuyển động.
  if (direction === 1) geometry.rotateX(Math.PI);
  return geometry;
}

/** Quầng sáng tròn mềm, tạo bằng dữ liệu nên không cần tải ảnh. */
export function createGlowTexture(size = 64) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x + 0.5 - size / 2, y + 0.5 - size / 2) / (size / 2);
      const value = Math.pow(Math.max(0, 1 - distance), 2.4);
      data.set([255, 255, 255, Math.round(value * 255)], (y * size + x) * 4);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** Hạt phân bố trong một lớp cầu quanh lõi. Dùng số giả ngẫu nhiên cố định để bố cục luôn giống nhau. */
export function createParticleGeometry(count: number) {
  let state = 7;
  const random = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new THREE.Color("#8b5cf6"), new THREE.Color("#22d3ee"), new THREE.Color("#f8fafc")];
  for (let i = 0; i < count; i++) {
    const radius = 1.9 + random() * 1.7;
    const theta = random() * Math.PI * 2;
    const y = random() * 2 - 1;
    const ring = Math.sqrt(1 - y * y);
    positions.set([Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius], i * 3);
    palette[Math.floor(random() * palette.length)]!.toArray(colors, i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}
