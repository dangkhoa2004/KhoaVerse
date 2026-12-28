import type { Profile } from "@/types";

/**
 * Toàn bộ thông tin cá nhân nằm ở đây.
 * Trường tùy chọn để undefined thì giao diện tự ẩn phần tương ứng.
 */
export const profile: Profile = {
  name: "Đăng Khoa",
  brand: "KhoaVerse",
  tagline: "Code. Create. Build.",
  role: { vi: "Creative Software Developer", en: "Creative Software Developer" },
  roles: "Software Developer / Creative Developer",
  education: "FPT Polytechnic Hải Phòng",
  github: "https://github.com/dangkhoa2004",

  avatar: undefined, // "/images/avatar.webp"
  email: undefined, // "ban@tenmien"
  facebook: "https://www.facebook.com/dangkh0a2004",
  linkedin: "https://www.linkedin.com/in/khoa-cao-%C4%91%C4%83ng-94051a390/",
  cvUrl: undefined, // "/cv.pdf"

  intro: {
    vi: "Mình viết phần mềm và thích biến ý tưởng thành thứ có thể mở lên, bấm thử và dùng được: từ website, ứng dụng đến thế giới trong game.",
    en: "I write software and like turning ideas into things you can open, click and actually use, from websites and apps to worlds inside games.",
  },
  about: {
    vi: [
      "Mình là Đăng Khoa, lập trình viên, từng học tại FPT Polytechnic Hải Phòng.",
      "Mình quan tâm đến ba hướng: website, ứng dụng và game. Với mình, code chỉ là một nửa công việc. Nửa còn lại là hiểu người dùng cần gì, rồi chăm chút giao diện và cảm giác khi họ sử dụng.",
    ],
    en: [
      "I'm Đăng Khoa, a developer who studied at FPT Polytechnic Hai Phong.",
      "I work across three areas: websites, apps and games. To me, code is only half of the job. The other half is understanding what people need, then caring about the interface and how it feels to use.",
    ],
  },
  highlights: [
    {
      icon: "user",
      title: { vi: "Bắt đầu từ người dùng", en: "Start with the user" },
      body: {
        vi: "Xác định người dùng cần làm gì trước khi chọn công nghệ.",
        en: "Work out what people need to do before choosing the technology.",
      },
    },
    {
      icon: "run",
      title: { vi: "Làm bản chạy được sớm", en: "Get it running early" },
      body: {
        vi: "Dựng phần cốt lõi trước, dùng thử rồi cải tiến từng bước.",
        en: "Build the core first, try it, then improve it step by step.",
      },
    },
    {
      icon: "feel",
      title: { vi: "Chăm chút trải nghiệm", en: "Care about the feel" },
      body: {
        vi: "Chuyển động, phản hồi và chi tiết nhỏ đều phục vụ người dùng.",
        en: "Motion, feedback and small details should all serve the person using it.",
      },
    },
  ],
  career: {
    vi: "Phát triển thành lập trình viên có thể đi cùng sản phẩm từ ý tưởng, thiết kế đến khi vận hành.",
    en: "To grow into a developer who can take a product from idea and design all the way to running it.",
  },
};
