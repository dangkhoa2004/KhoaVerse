import type { Project } from "@/types";

/**
 * Mọi repository công khai tại https://github.com/dangkhoa2004, cộng với Tinh Linh Giới.
 * Mô tả và công nghệ lấy từ README, package.json và Cargo.toml của từng repository (12/2026).
 * Thứ tự trong mảng là thứ tự hiển thị. Chỉ điền sourceUrl và liveDemo khi có URL thật.
 */
export const projects: Project[] = [
  {
    slug: "khoaforge",
    name: "KhoaForge",
    category: "web",
    status: "live",
    featured: true,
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
    featured: true,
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
  {
    slug: "khoaverse",
    name: "KhoaVerse",
    category: "web",
    status: "development",
    thumbnail: "core",
    summary: {
      vi: "Portfolio 3D bạn đang xem, với mô hình dựng hoàn toàn bằng code.",
      en: "The 3D portfolio you are viewing, with a model built entirely in code.",
    },
    overview: {
      vi: ["KhoaVerse giới thiệu Đăng Khoa và toàn bộ dự án qua một không gian 3D. Nội dung vẫn đọc được đầy đủ khi trình duyệt không có WebGL."],
      en: ["KhoaVerse presents Đăng Khoa and every project through a 3D space. All content stays readable when the browser has no WebGL."],
    },
    features: [
      {
        title: { vi: "Lõi năng lượng", en: "Energy core" },
        body: {
          vi: "Rê chuột vào chấm sáng trên quỹ đạo để mọc ra danh sách dự án thuộc nhóm đó.",
          en: "Hover a glowing dot on an orbit to grow the list of projects in that group.",
        },
      },
      {
        title: { vi: "Song ngữ", en: "Two languages" },
        body: {
          vi: "Chuyển giữa tiếng Việt và tiếng Anh, trình duyệt ghi nhớ lựa chọn.",
          en: "Switch between Vietnamese and English, and the browser remembers.",
        },
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/KhoaVerse",
  },
  {
    slug: "netra",
    name: "Netra",
    category: "app",
    status: "live",
    thumbnail: "network",
    summary: {
      vi: "Ứng dụng theo dõi Windows 11 tôn trọng riêng tư: bạn dùng ứng dụng nào, bao lâu và chúng làm gì trên mạng.",
      en: "A privacy-first Windows 11 monitor: which apps you use, for how long, and what they do on the network.",
    },
    overview: {
      vi: ["Netra chạy nền và chỉ ghi siêu dữ liệu vào một tệp SQLite trên máy. Không tài khoản, không đám mây, không thu thập dữ liệu từ xa."],
      en: ["Netra runs in the background and records only metadata into one SQLite file on your PC. No account, no cloud, no telemetry."],
    },
    features: [
      {
        title: { vi: "Thời gian sử dụng", en: "App usage" },
        body: {
          vi: "Tính thời gian dùng thực của từng ứng dụng, bỏ qua lúc máy rảnh, khóa hoặc ngủ.",
          en: "Measures active time per app, leaving out idle, locked and sleep time.",
        },
      },
      {
        title: { vi: "Lưu lượng mạng", en: "Network traffic" },
        body: {
          vi: "Xem tải lên, tải xuống và kết nối của từng ứng dụng.",
          en: "See uploads, downloads and connections for each app.",
        },
      },
      {
        title: { vi: "Cảnh báo cục bộ", en: "Local alerts" },
        body: {
          vi: "Báo khi mạng tăng đột biến, ứng dụng chạy nền tốn dữ liệu hoặc vượt giới hạn dùng.",
          en: "Warns about network spikes, heavy background traffic and usage limits.",
        },
      },
    ],
    tech: ["Rust", "Tauri", "React", "TypeScript", "SQLite", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/Netra",
  },
  {
    slug: "nexdo",
    name: "Nexdo",
    category: "app",
    status: "live",
    thumbnail: "planner",
    summary: {
      vi: "Danh sách việc cần làm, kế hoạch ngày và lịch cho Windows 11, dùng được khi không có mạng.",
      en: "An offline-first to-do list, daily planner and calendar for Windows 11.",
    },
    overview: {
      vi: ["Nexdo gom công việc, kế hoạch và lịch vào một chỗ trên máy của bạn. Không tài khoản, không đám mây, không theo dõi."],
      en: ["Nexdo keeps tasks, plans and calendar in one place on your computer. No account, no cloud, no tracking."],
    },
    features: [
      {
        title: { vi: "Công việc", en: "Tasks" },
        body: {
          vi: "Ưu tiên, hạn chót, nhắc nhở, lặp lại, việc con và tệp đính kèm.",
          en: "Priorities, due dates, reminders, recurrence, subtasks and attachments.",
        },
      },
      {
        title: { vi: "Lịch", en: "Calendar" },
        body: {
          vi: "Xem theo tháng, tuần, ngày và kéo thả công việc sang ngày khác.",
          en: "Month, week and day views, with drag and drop between days.",
        },
      },
      {
        title: { vi: "Tập trung", en: "Focus" },
        body: {
          vi: "Đồng hồ Pomodoro gắn với công việc và thống kê tiến độ.",
          en: "A Pomodoro timer linked to tasks, plus progress statistics.",
        },
      },
    ],
    tech: ["TypeScript", "React", "Tauri", "Rust", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/Nexdo",
  },
  {
    slug: "luvie",
    name: "Luvie",
    category: "app",
    status: "development",
    thumbnail: "moments",
    summary: {
      vi: "Người bạn đồng hành cá nhân trên Windows cho chi tiêu, sức khỏe, bữa ăn, tủ đồ và khoảnh khắc.",
      en: "A personal Windows companion for money, wellness, food, style and moments.",
    },
    overview: {
      vi: [
        "Luvie gom những việc thường nằm ở nhiều ứng dụng vào một không gian riêng tư theo phong cách Kawaii Neon. Mọi dữ liệu lưu trên máy. Dự án chưa có bản phát hành sẵn.",
      ],
      en: [
        "Luvie brings things that usually live in separate apps into one private space with a Kawaii Neon style. Everything is stored on your computer. There is no published release yet.",
      ],
    },
    features: [
      {
        title: { vi: "Chi tiêu", en: "Money" },
        body: {
          vi: "Thu chi, ngân sách tháng, mục tiêu tiết kiệm và biểu đồ.",
          en: "Income, spending, monthly budgets, saving goals and charts.",
        },
      },
      {
        title: { vi: "Bếp và tủ đồ", en: "Kitchen and closet" },
        body: {
          vi: "Công thức, thực đơn tuần, danh sách đi chợ và phối trang phục.",
          en: "Recipes, weekly meals, shopping lists and an outfit builder.",
        },
      },
      {
        title: { vi: "Khoảnh khắc", en: "Moments" },
        body: {
          vi: "Lưu ảnh kèm chú thích và tâm trạng, chỉ mình bạn xem.",
          en: "Photos with captions and moods, kept private.",
        },
      },
    ],
    tech: ["TypeScript", "React", "Tauri", "Rust", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/Luvie",
  },
  {
    slug: "voxlabs",
    name: "VoxLabs",
    category: "web",
    status: "live",
    thumbnail: "voice",
    summary: {
      vi: "Giao diện website cho nền tảng tạo giọng nói AI tiếng Việt và đa ngôn ngữ.",
      en: "Website interface for a Vietnamese and multilingual AI voice platform.",
    },
    overview: {
      vi: ["Repository chứa mã nguồn giao diện của VoxLabs, nền tảng chuyển văn bản và phụ đề thành giọng nói."],
      en: ["The repository holds the interface source of VoxLabs, a platform that turns text and subtitles into speech."],
    },
    features: [
      {
        title: { vi: "Đường thanh điệu", en: "Tone line" },
        body: {
          vi: "Vẽ đường nét theo đúng dấu của câu tiếng Việt đang nhập.",
          en: "Draws a line that follows the tones of the Vietnamese sentence you type.",
        },
      },
      {
        title: { vi: "Đổi sáng tối", en: "Light and dark" },
        body: {
          vi: "Kéo dây bóng đèn để chuyển giao diện.",
          en: "Pull the lamp cord to switch themes.",
        },
      },
    ],
    tech: ["HTML", "Tailwind CSS", "JavaScript"],
    sourceUrl: "https://github.com/dangkhoa2004/VoxLabs",
    liveDemo: "https://dangkhoa2004.github.io/VoxLabs/",
    screenshots: [
      {
        src: "/images/projects/voxlabs-home.webp",
        width: 1440,
        height: 900,
        caption: { vi: "Trang chủ VoxLabs", en: "VoxLabs home page" },
        alt: {
          vi: "Phần mở đầu trang chủ VoxLabs ở giao diện tối",
          en: "Top of the VoxLabs home page in the dark theme",
        },
      },
    ],
  },
  {
    slug: "cevlink",
    name: "CEVlink",
    category: "web",
    status: "development",
    thumbnail: "hanzi",
    summary: {
      vi: "Ứng dụng học tiếng Trung cho học viên, giáo viên và quản trị viên.",
      en: "A Chinese learning app for students, teachers and administrators.",
    },
    overview: {
      vi: ["CEVlink (repository haohoctap) gồm web React, API Node.js và cơ sở dữ liệu MySQL, có khu vực riêng cho từng vai trò."],
      en: ["CEVlink (repository haohoctap) combines a React web app, a Node.js API and a MySQL database, with separate areas for each role."],
    },
    features: [
      {
        title: { vi: "Học viên", en: "Students" },
        body: {
          vi: "Lộ trình năm trình độ, sổ từ vựng, thẻ ghi nhớ, thi thử và bảng xếp hạng.",
          en: "A five-level path, vocabulary book, flashcards, mock tests and a leaderboard.",
        },
      },
      {
        title: { vi: "Giáo viên", en: "Teachers" },
        body: {
          vi: "Soạn khóa học, giao bài, chấm điểm và theo dõi tiến độ.",
          en: "Build courses, assign work, grade it and follow progress.",
        },
      },
      {
        title: { vi: "Quản trị", en: "Administration" },
        body: {
          vi: "Quản lý người dùng, kiểm duyệt khóa học và xem báo cáo.",
          en: "Manage users, review courses and read reports.",
        },
      },
    ],
    tech: ["TypeScript", "React", "Vite", "Node.js", "Express", "MySQL"],
    sourceUrl: "https://github.com/dangkhoa2004/haohoctap",
  },
  {
    slug: "hoang-nhan",
    name: "Gạch men Hoàng Nhân",
    category: "web",
    status: "development",
    thumbnail: "tiles",
    summary: {
      vi: "Website giới thiệu cửa hàng gạch men với sản phẩm, bộ sưu tập, dự án và bài viết.",
      en: "A website for a ceramic tile store, with products, collections, projects and articles.",
    },
    overview: {
      vi: ["Website tĩnh viết bằng Vue 3, nội dung quản lý trong một tệp dữ liệu nên không cần backend hay CMS."],
      en: ["A static Vue 3 site whose content lives in one data file, so it needs no backend or CMS."],
    },
    features: [
      {
        title: { vi: "Danh mục sản phẩm", en: "Product catalog" },
        body: {
          vi: "Danh sách và trang chi tiết cho sản phẩm, bộ sưu tập và dự án.",
          en: "Lists and detail pages for products, collections and projects.",
        },
      },
      {
        title: { vi: "Tư vấn", en: "Enquiries" },
        body: {
          vi: "Form mở ứng dụng email với nội dung đã nhập sẵn.",
          en: "A form that opens the email app with the message filled in.",
        },
      },
    ],
    tech: ["Vue", "TypeScript", "Vite", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/CuaHangHoangNhan",
  },
  {
    slug: "cineboo",
    name: "CineBoo",
    category: "web",
    status: "development",
    thumbnail: "cinema",
    summary: {
      vi: "Giao diện quản trị cho hệ thống bán vé xem phim trực tuyến CineBoo.",
      en: "Admin interface for CineBoo, an online movie ticketing system.",
    },
    overview: {
      vi: ["Giao diện quản trị xây dựng trên Vue 3 và Vite, dựa trên Vue Pure Admin."],
      en: ["An admin interface on Vue 3 and Vite, based on Vue Pure Admin."],
    },
    features: [
      {
        title: { vi: "Đặt vé", en: "Booking" },
        body: {
          vi: "Xem lịch chiếu, chọn ghế và đặt vé.",
          en: "Browse showtimes, pick seats and book tickets.",
        },
      },
      {
        title: { vi: "Phân quyền", en: "Permissions" },
        body: {
          vi: "Quản lý vai trò và quyền truy cập theo từng trang.",
          en: "Manages roles and access for each page.",
        },
      },
    ],
    tech: ["Vue", "TypeScript", "Vite", "Pinia", "Chart.js"],
    sourceUrl: "https://github.com/dangkhoa2004/frontend-cineboo",
  },
  {
    slug: "pos-app",
    name: "POS App",
    category: "app",
    status: "development",
    thumbnail: "receipt",
    summary: {
      vi: "Ứng dụng quản lý bán hàng trên máy tính, viết bằng Java Swing.",
      en: "A desktop point-of-sale app written in Java Swing.",
    },
    overview: {
      vi: ["POS App quản lý sản phẩm, hóa đơn, khách hàng, tồn kho và nhân viên, theo mô hình MVC và lưu dữ liệu trong MySQL."],
      en: ["POS App manages products, invoices, customers, stock and staff. It follows MVC and stores data in MySQL."],
    },
    features: [
      {
        title: { vi: "Bán hàng", en: "Sales" },
        body: {
          vi: "Thêm sản phẩm vào giỏ, thanh toán và in hóa đơn.",
          en: "Add products to a cart, check out and print invoices.",
        },
      },
      {
        title: { vi: "Kho", en: "Stock" },
        body: {
          vi: "Theo dõi tồn kho và tạo phiếu nhập, xuất hàng.",
          en: "Track stock and create goods-in and goods-out notes.",
        },
      },
      {
        title: { vi: "Phân quyền", en: "Roles" },
        body: {
          vi: "Tài khoản nhân viên theo vai trò quản trị và nhân viên.",
          en: "Staff accounts with admin and staff roles.",
        },
      },
    ],
    tech: ["Java", "Java Swing", "FlatLaf", "MySQL"],
    sourceUrl: "https://github.com/dangkhoa2004/pos_app",
  },
  {
    slug: "badge-preview",
    name: "Badge Preview Service",
    category: "web",
    status: "live",
    thumbnail: "badges",
    summary: {
      vi: "Chọn badge, xem trước và chỉnh mã HTML, CSS, JavaScript ngay trên trình duyệt.",
      en: "Pick a badge, preview it and edit its HTML, CSS and JavaScript in the browser.",
    },
    overview: {
      vi: ["Ứng dụng web nhỏ gọn để tìm và tùy biến badge. Danh mục badge của dự án này cũng được dùng lại trong KhoaForge."],
      en: ["A small web app for finding and customizing badges. KhoaForge also reuses its badge catalog."],
    },
    features: [
      {
        title: { vi: "Tìm kiếm", en: "Search" },
        body: {
          vi: "Lọc badge theo tên trong lúc gõ.",
          en: "Filters badges by name as you type.",
        },
      },
      {
        title: { vi: "Chỉnh mã trực tiếp", en: "Live editing" },
        body: {
          vi: "Sửa mã, xem kết quả ngay và khôi phục bản gốc khi cần.",
          en: "Edit the code, see the result and reset when needed.",
        },
      },
    ],
    tech: ["HTML", "JavaScript", "Tailwind CSS"],
    sourceUrl: "https://github.com/dangkhoa2004/badge-preview-service",
    liveDemo: "https://dangkhoa2004.github.io/badge-preview-service/",
    screenshots: [
      {
        src: "/images/projects/badge-preview-home.webp",
        width: 1440,
        height: 900,
        caption: { vi: "Trang chủ Badge Preview Service", en: "Badge Preview Service home page" },
        alt: {
          vi: "Danh sách badge ở thanh bên và khung xem trước",
          en: "Badge list in the sidebar with a preview area",
        },
      },
    ],
  },
  {
    slug: "github-profile",
    name: "GitHub Profile",
    category: "web",
    status: "live",
    thumbnail: "readme",
    summary: {
      vi: "README hồ sơ GitHub, tự đồng bộ danh sách repository và ngôn ngữ mỗi ngày.",
      en: "A GitHub profile README that syncs its repository and language lists every day.",
    },
    overview: {
      vi: ["Trang giới thiệu trên GitHub của Đăng Khoa, có tiếng Việt và tiếng Anh."],
      en: ["Đăng Khoa's introduction page on GitHub, in Vietnamese and English."],
    },
    features: [
      {
        title: { vi: "Tự cập nhật", en: "Self-updating" },
        body: {
          vi: "GitHub Actions đồng bộ danh sách dự án và ngôn ngữ mỗi ngày.",
          en: "GitHub Actions syncs the project and language lists daily.",
        },
      },
    ],
    tech: ["Markdown", "GitHub Actions"],
    sourceUrl: "https://github.com/dangkhoa2004/dangkhoa2004",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
