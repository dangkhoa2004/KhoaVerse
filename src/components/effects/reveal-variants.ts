export interface RevealVariant {
  name: string;
  keyframes: { transform?: string[]; clipPath?: string[]; filter?: string[] };
  duration: number;
}

/** Các kiểu xuất hiện. Thêm một mục vào đây là website tự dùng ngẫu nhiên. */
export const revealVariants: RevealVariant[] = [
  {
    name: "flip-up",
    duration: 0.85,
    keyframes: { transform: ["perspective(1100px) rotateX(-58deg) translateY(70px)", "perspective(1100px) rotateX(0deg) translateY(0px)"] },
  },
  {
    name: "door",
    duration: 0.9,
    keyframes: { transform: ["perspective(1200px) rotateY(62deg) translateX(-60px)", "perspective(1200px) rotateY(0deg) translateX(0px)"] },
  },
  {
    name: "deep",
    duration: 0.85,
    keyframes: {
      transform: ["perspective(900px) translateZ(-480px) rotateZ(-5deg)", "perspective(900px) translateZ(0px) rotateZ(0deg)"],
      filter: ["blur(8px)", "blur(0px)"],
    },
  },
  {
    name: "tumble",
    duration: 0.95,
    keyframes: {
      transform: [
        "perspective(1000px) rotateX(32deg) rotateY(-34deg) translateY(60px)",
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      ],
    },
  },
  {
    name: "splash",
    duration: 0.95,
    keyframes: { clipPath: ["circle(0% at 18% 82%)", "circle(150% at 18% 82%)"], transform: ["scale(1.06)", "scale(1)"] },
  },
  {
    name: "shard",
    duration: 0.85,
    keyframes: { clipPath: ["polygon(0% 0%, 0% 0%, -45% 100%, -45% 100%)", "polygon(0% 0%, 145% 0%, 100% 100%, -45% 100%)"] },
  },
  {
    name: "shutter",
    duration: 0.8,
    keyframes: { clipPath: ["inset(50% 0% 50% 0%)", "inset(0% 0% 0% 0%)"], transform: ["scaleX(0.9)", "scaleX(1)"] },
  },
];

let bag: RevealVariant[] = [];
let previous = "";

/** Rút ngẫu nhiên như bốc bài: dùng hết mọi kiểu mới lặp lại, và không có hai kiểu giống nhau liền kề. */
export function nextRevealVariant(random: () => number = Math.random): RevealVariant {
  if (bag.length === 0) {
    bag = [...revealVariants];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [bag[i], bag[j]] = [bag[j]!, bag[i]!];
    }
    if (bag.at(-1)!.name === previous) bag.unshift(bag.pop()!);
  }
  const variant = bag.pop()!;
  previous = variant.name;
  return variant;
}
