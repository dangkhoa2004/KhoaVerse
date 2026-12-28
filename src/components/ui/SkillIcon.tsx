import { Box, CodeXml, Gamepad2, Wrench, type LucideIcon } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { brandPaths, type BrandIconName } from "./brand-paths";

/** Những công nghệ không có logo trong Simple Icons dùng icon chung của Lucide. */
const generic: Record<string, LucideIcon> = { vscode: CodeXml, libgdx: Gamepad2, minecraft: Box };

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
