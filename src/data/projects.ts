import type { Project } from "@/types";

/** Thứ tự trong mảng là thứ tự hiển thị. Chỉ điền sourceUrl và liveDemo khi có URL thật. */
export const projects: Project[] = [
  {
    slug: "khoaforge",
    name: "KhoaForge",
    category: "web",
    status: "live",
    thumbnail: "forge",
    summary: {
      vi: "Nền tảng tài nguyên giao diện dành cho lập trình viên, gồm Components, Templates và Studio.",
      en: "A UI resource platform for developers, with Components, Templates and a Studio.",
    },
    overview: {
      vi: [
        "KhoaForge là thư viện giao diện tiếng Việt. Lập trình viên có thể xem trước, chỉnh sửa rồi sao chép component hoặc template vào dự án của mình.",
        "Dự án chạy hoàn toàn trên trình duyệt, không cần tài khoản hay máy chủ riêng. Mã nguồn mở theo giấy phép MIT.",
      ],
      en: [
        "KhoaForge is a Vietnamese UI library. Developers can preview, adjust and copy a component or template straight into their own project.",
        "It runs entirely in the browser, with no account or dedicated server. The source is open under the MIT license.",
      ],
    },
    features: [
      {
        title: { vi: "Components", en: "Components" },
        body: {
          vi: "Lọc theo danh mục, tag và từ khóa, xem trước rồi sao chép mã HTML hoàn chỉnh.",
          en: "Filter by category, tag or keyword, preview, then copy the complete HTML.",
        },
      },
      {
        title: { vi: "Templates", en: "Templates" },
        body: {
          vi: "Mẫu trang dựng sẵn để bắt đầu nhanh thay vì làm từ trang trắng.",
          en: "Ready-made pages, so you don't have to start from a blank one.",
        },
      },
      {
        title: { vi: "Studio", en: "Studio" },
        body: {
          vi: "Viết và thử HTML, CSS, JavaScript ngay trên web, xem ở ba kích thước màn hình, xuất ra HTML hoặc JSON.",
          en: "Write and test HTML, CSS and JavaScript on the web, preview at three screen sizes, and export HTML or JSON.",
        },
      },
      {
        title: { vi: "Themes và Icons", en: "Themes and Icons" },
        body: {
          vi: "Bộ theme màu và icon SVG có hoạt ảnh, sao chép được kèm CSS.",
          en: "Color themes and animated SVG icons that copy with their CSS.",
        },
      },
    ],
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/KhoaForge",
    liveDemo: "https://dangkhoa2004.github.io/KhoaForge/",
    screenshots: [
      {
        src: "/images/projects/khoaforge-home.webp",
        width: 1440,
        height: 900,
        caption: { vi: "Trang chủ KhoaForge", en: "KhoaForge home page" },
        alt: {
          vi: "Tiêu đề Thư viện UI cho Design Engineers, các danh mục nổi bật và nút mở Creator Studio",
          en: "Headline reading UI library for Design Engineers, featured categories and a button to open Creator Studio",
        },
      },
      {
        src: "/images/projects/khoaforge-components.webp",
        width: 1440,
        height: 900,
        caption: { vi: "Thư viện Components của KhoaForge", en: "KhoaForge component library" },
        alt: {
          vi: "Lưới component có ô tìm kiếm và bộ lọc theo danh mục, tag",
          en: "Grid of components with a search box and filters by category and tag",
        },
      },
      {
        src: "/images/projects/khoaforge-studio.webp",
        width: 1440,
        height: 900,
        caption: { vi: "Trình soạn thảo Studio của KhoaForge", en: "KhoaForge Studio editor" },
        alt: {
          vi: "Biểu mẫu thông tin component bên trái, khung xem trước trực tiếp bên phải",
          en: "Component details form on the left, live preview on the right",
        },
      },
    ],
  },
  {
    slug: "tinh-linh-gioi",
    name: "Tinh Linh Giới",
    category: "game",
    status: "planning",
    thumbnail: "realm",
    summary: {
      vi: "Dự án Minecraft RPG kết hợp hệ thống nông trại và tiến trình nhân vật.",
      en: "A Minecraft RPG project that combines a farming system with character progression.",
    },
    overview: {
      vi: [
        "Tinh Linh Giới là dự án Minecraft RPG, nơi việc làm nông và phát triển nhân vật cùng nằm trong một vòng chơi.",
        "Dự án đang ở giai đoạn lên kế hoạch và phát triển, nên nội dung dưới đây là định hướng và có thể thay đổi. Hiện chưa có mã nguồn hay bản chơi thử công khai.",
      ],
      en: [
        "Tinh Linh Giới (Spirit Realm) is a Minecraft RPG project where farming and character growth belong to the same gameplay loop.",
        "It is still being planned and developed, so what follows is direction and may change. There is no public source code or playable build yet.",
      ],
    },
    features: [
      {
        title: { vi: "Hệ thống nông trại", en: "Farming system" },
        body: {
          vi: "Trồng trọt là một phần của lối chơi, không chỉ là hoạt động phụ.",
          en: "Growing crops is part of the gameplay, not just a side activity.",
        },
      },
      {
        title: { vi: "Tiến trình nhân vật", en: "Character progression" },
        body: {
          vi: "Nhân vật phát triển dần theo quá trình chơi, theo tinh thần RPG.",
          en: "Characters grow as you play, in the spirit of an RPG.",
        },
      },
    ],
    tech: ["Java", "Minecraft Java Plugins"],
    techPlanned: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
