import type { Milestone } from "@/types";

/** Chỉ thêm date khi biết chắc. Ngày của KhoaForge và KhoaVerse lấy theo ngày tạo repository trên GitHub. */
export const journey: Milestone[] = [
  {
    id: "fpt-polytechnic",
    kind: "education",
    state: "done",
    period: "08/2022 - 12/2024",
    title: { vi: "FPT Polytechnic Hải Phòng", en: "FPT Polytechnic Hai Phong" },
    subtitle: { vi: "Cao Đẳng", en: "College" },
    body: {
      vi: "Học lập trình và bắt đầu tự xây dựng sản phẩm của mình.",
      en: "Studied programming and started to build products of my own.",
    },
  },
  {
    id: "khoaforge",
    kind: "project",
    state: "done",
    date: "2026-12",
    title: { vi: "Công khai KhoaForge", en: "KhoaForge goes public" },
    body: {
      vi: "Mở mã nguồn thư viện giao diện gồm Components, Templates và Studio.",
      en: "Open-sourced a UI library with Components, Templates and a Studio.",
    },
    projectSlug: "khoaforge",
  },
  {
    id: "khoaverse",
    kind: "project",
    state: "done",
    date: "2026-12",
    title: { vi: "Xây dựng KhoaVerse", en: "Building KhoaVerse" },
    body: {
      vi: "Portfolio 3D bạn đang xem, với mô hình được dựng hoàn toàn bằng code.",
      en: "The 3D portfolio you are looking at, with a model built entirely in code.",
    },
  },
  {
    id: "tinh-linh-gioi",
    kind: "project",
    state: "current",
    title: { vi: "Phát triển Tinh Linh Giới", en: "Developing Tinh Linh Giới" },
    body: {
      vi: "Lên kế hoạch cho dự án Minecraft RPG có nông trại và tiến trình nhân vật.",
      en: "Planning a Minecraft RPG project with farming and character progression.",
    },
    projectSlug: "tinh-linh-gioi",
  },
  {
    id: "direction",
    kind: "direction",
    state: "next",
    title: { vi: "Đi cùng sản phẩm trọn vẹn", en: "Owning a product end to end" },
    body: {
      vi: "Rèn luyện cả lập trình lẫn thiết kế để đưa sản phẩm từ ý tưởng đến tay người dùng.",
      en: "Growing in both engineering and design to take products from idea to users.",
    },
  },
];
