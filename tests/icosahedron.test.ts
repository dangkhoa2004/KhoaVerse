import { describe, expect, it } from "vitest";
import { centroid, icosahedronFaces, shrink } from "@/lib/icosahedron";

describe("icosahedron", () => {
  const faces = icosahedronFaces(2);

  it("có 20 mặt với mọi đỉnh nằm trên mặt cầu", () => {
    expect(faces).toHaveLength(20);
    for (const vertex of faces.flat()) expect(Math.hypot(...vertex)).toBeCloseTo(2);
  });

  it("có pháp tuyến hướng ra ngoài", () => {
    for (const [a, b, c] of faces) {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as const;
      const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]] as const;
      const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]] as const;
      const center = centroid([a, b, c]);
      expect(normal[0] * center[0] + normal[1] * center[1] + normal[2] * center[2]).toBeGreaterThan(0);
    }
  });

  it("thu nhỏ quanh tâm mà không dịch chuyển mặt", () => {
    const before = centroid(faces[0]!);
    centroid(shrink(faces[0]!, 0.5)).forEach((value, axis) => expect(value).toBeCloseTo(before[axis]!));
  });
});
