import { AppWindow, Box, CodeXml, Gamepad2, Wrench, type LucideIcon } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { brandPaths, type BrandIconName } from "./brand-paths";

/** Những công nghệ không có logo trong Simple Icons dùng icon chung của Lucide. */
const generic: Record<string, LucideIcon> = { vscode: CodeXml, libgdx: Gamepad2, minecraft: Box, swing: AppWindow };

const colors: Record<string, string> = {
  html: "#f1662a",
  css: "#a97bff",
  javascript: "#f7df1e",
  typescript: "#5b9be6",
  react: "#61dafb",
  nextjs: "#f8fafc",
  tailwind: "#38bdf8",
  nodejs: "#6cc24a",
  java: "#f8981d",
  python: "#ffd43b",
  git: "#f4644a",
  github: "#f8fafc",
  vscode: "#3ba7f0",
  docker: "#4aa3f5",
  libgdx: "#f0625a",
  minecraft: "#7fc15e",
  vue: "#42b883",
  rust: "#f0a27a",
  tauri: "#ffc131",
  vite: "#b08cff",
  mysql: "#5fa8c9",
  sqlite: "#5cb2e6",
  php: "#9a9fe0",
  bootstrap: "#a06bf0",
  postman: "#ff7a47",
  express: "#f8fafc",
  kotlin: "#b07dff",
  threejs: "#f8fafc",
  vitest: "#a3c93a",
  figma: "#f4704b",
  netbeans: "#4fc3e8",
  eslint: "#8f86f5",
  actions: "#4f9bff",
  capacitor: "#5ab8ff",
  pnpm: "#f9ad00",
  framer: "#e879f9",
  reactquery: "#ff6b6b",
  xampp: "#fb8a3c",
  swing: "#f8981d",
};

export function SkillIcon({ name }: { name: string }) {
  const color = colors[name] ?? "#94a3b8";
  if (name in brandPaths) {
    return (
      <span style={{ color }}>
        <BrandIcon name={name as BrandIconName} className="size-6" />
      </span>
    );
  }
  const Icon = generic[name] ?? Wrench;
  return <Icon size={24} color={color} aria-hidden="true" />;
}
