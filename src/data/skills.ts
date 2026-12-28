import type { SkillGroup } from "@/types";

/**
 * confirmed: false nghĩa là dữ liệu mẫu, chưa được Đăng Khoa xác nhận.
 * Khi còn kỹ năng chưa xác nhận, website hiện một ghi chú ngắn ở cuối phần Kỹ năng.
 * Đổi thành true, hoặc xóa dòng không đúng. Icon khai báo ở components/ui/SkillIcon.tsx.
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
      { name: "TypeScript", icon: "typescript", confirmed: false },
      { name: "React", icon: "react", confirmed: false },
      { name: "Next.js", icon: "nextjs", confirmed: false },
      { name: "Tailwind CSS", icon: "tailwind", confirmed: true },
    ],
  },
  {
    id: "backend",
    title: { vi: "Backend", en: "Backend" },
    body: { vi: "Xử lý dữ liệu và logic phía máy chủ.", en: "Data and server-side logic." },
    skills: [
      { name: "Node.js", icon: "nodejs", confirmed: false },
      { name: "Java", icon: "java", confirmed: false },
      { name: "Python", icon: "python", confirmed: false },
    ],
  },
  {
    id: "tools",
    title: { vi: "Công cụ", en: "Tools" },
    body: { vi: "Quản lý mã nguồn và môi trường phát triển.", en: "Source control and development environment." },
    skills: [
      { name: "Git", icon: "git", confirmed: true },
      { name: "GitHub", icon: "github", confirmed: true },
      { name: "VS Code", icon: "vscode", confirmed: false },
      { name: "Docker", icon: "docker", confirmed: false },
    ],
  },
  {
    id: "game",
    title: { vi: "Phát triển game", en: "Game development" },
    body: { vi: "Lối chơi và hệ thống trong game bằng Java.", en: "Gameplay and in-game systems with Java." },
    skills: [
      { name: "LibGDX", icon: "libgdx", confirmed: false },
      { name: "Minecraft Java Plugins", icon: "minecraft", confirmed: false },
    ],
  },
];
