import type { SkillGroup } from "@/types";

/**
 * confirmed: true khi kỹ năng có trong README hồ sơ GitHub của Đăng Khoa hoặc trong mã nguồn một repository công khai.
 * confirmed: false là dữ liệu mẫu chưa có căn cứ. Khi còn mục như vậy, website hiện một ghi chú ngắn ở cuối phần Kỹ năng.
 * Icon khai báo ở components/ui/SkillIcon.tsx.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: { vi: "Frontend", en: "Frontend" },
    body: {
      vi: "Giao diện web, từ trang tĩnh đến ứng dụng nhiều tương tác.",
      en: "Web interfaces, from static pages to highly interactive apps.",
    },
    skills: [
      { name: "HTML", icon: "html", confirmed: true },
      { name: "CSS", icon: "css", confirmed: true },
      { name: "JavaScript", icon: "javascript", confirmed: true },
      { name: "TypeScript", icon: "typescript", confirmed: true },
      { name: "React", icon: "react", confirmed: true },
      { name: "Vue", icon: "vue", confirmed: true },
      { name: "Next.js", icon: "nextjs", confirmed: true },
      { name: "Tailwind CSS", icon: "tailwind", confirmed: true },
      { name: "Bootstrap", icon: "bootstrap", confirmed: true },
      { name: "Vite", icon: "vite", confirmed: true },
      { name: "Three.js", icon: "threejs", confirmed: true },
      { name: "Motion", icon: "framer", confirmed: true },
      { name: "TanStack Query", icon: "reactquery", confirmed: true },
    ],
  },
  {
    id: "backend",
    title: { vi: "Backend và dữ liệu", en: "Backend and data" },
    body: {
      vi: "API, xử lý dữ liệu và cơ sở dữ liệu.",
      en: "APIs, data processing and databases.",
    },
    skills: [
      { name: "Node.js", icon: "nodejs", confirmed: true },
      { name: "Express", icon: "express", confirmed: true },
      { name: "Java", icon: "java", confirmed: true },
      { name: "Python", icon: "python", confirmed: true },
      { name: "PHP", icon: "php", confirmed: true },
      { name: "MySQL", icon: "mysql", confirmed: true },
      { name: "SQLite", icon: "sqlite", confirmed: true },
    ],
  },
  {
    id: "tools",
    title: { vi: "Công cụ", en: "Tools" },
    body: {
      vi: "Quản lý mã nguồn, thiết kế, kiểm thử và tự động hóa.",
      en: "Source control, design, testing and automation.",
    },
    skills: [
      { name: "Git", icon: "git", confirmed: true },
      { name: "GitHub", icon: "github", confirmed: true },
      { name: "VS Code", icon: "vscode", confirmed: true },
      { name: "Figma", icon: "figma", confirmed: true },
      { name: "Postman", icon: "postman", confirmed: true },
      { name: "GitHub Actions", icon: "actions", confirmed: true },
      { name: "Vitest", icon: "vitest", confirmed: true },
      { name: "ESLint", icon: "eslint", confirmed: true },
      { name: "pnpm", icon: "pnpm", confirmed: true },
      { name: "NetBeans", icon: "netbeans", confirmed: true },
      { name: "XAMPP", icon: "xampp", confirmed: true },
      { name: "Docker", icon: "docker", confirmed: false },
    ],
  },
  {
    id: "app",
    title: { vi: "Ứng dụng", en: "Apps" },
    body: {
      vi: "Phần mềm máy tính và ứng dụng đa nền tảng.",
      en: "Desktop software and cross-platform apps.",
    },
    skills: [
      { name: "Rust", icon: "rust", confirmed: true },
      { name: "Tauri", icon: "tauri", confirmed: true },
      { name: "Java Swing", icon: "swing", confirmed: true },
      { name: "Kotlin", icon: "kotlin", confirmed: true },
      { name: "Capacitor", icon: "capacitor", confirmed: true },
    ],
  },
  {
    id: "game",
    title: { vi: "Phát triển game", en: "Game development" },
    body: {
      vi: "Lối chơi và hệ thống trong game bằng Java.",
      en: "Gameplay and in-game systems with Java.",
    },
    skills: [
      { name: "LibGDX", icon: "libgdx", confirmed: false },
      { name: "Minecraft Java Plugins", icon: "minecraft", confirmed: false },
    ],
  },
];

/** Ngôn ngữ có trong mã nguồn các repository công khai, dùng cho dải chữ chạy. */
export const languages = [
  { name: "TypeScript", icon: "typescript" },
  { name: "Rust", icon: "rust" },
  { name: "Vue", icon: "vue" },
  { name: "Java", icon: "java" },
  { name: "JavaScript", icon: "javascript" },
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "Kotlin", icon: "kotlin" },
  { name: "Python", icon: "python" },
];
