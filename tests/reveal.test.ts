import { describe, expect, it } from "vitest";
import { nextRevealVariant, revealVariants } from "@/components/effects/reveal-variants";

describe("reveal ngẫu nhiên", () => {
  it("dùng hết mọi kiểu trong mỗi vòng và không lặp hai kiểu liền nhau", () => {
    const names = Array.from({ length: revealVariants.length * 40 }, () => nextRevealVariant().name);
    names.slice(1).forEach((name, index) => expect(name).not.toBe(names[index]));
    for (let i = 0; i < names.length; i += revealVariants.length) {
      expect(new Set(names.slice(i, i + revealVariants.length)).size).toBe(revealVariants.length);
    }
  });
});
