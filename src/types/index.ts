export type Locale = "vi" | "en";

/** Nội dung có đủ hai ngôn ngữ. Thiếu một bản dịch thì TypeScript báo lỗi. */
export type Localized<T = string> = Record<Locale, T>;

export type SectionId = "home" | "about" | "skills" | "projects" | "journey" | "contact";

export interface Profile {
  name: string;
  brand: string;
  tagline: string;
  role: Localized;
  roles: string;
  education: string;
  github: string;
  /** Các trường dưới đây là tùy chọn. Bỏ trống thì nút hoặc khung tương ứng tự ẩn. */
  avatar?: string;
  email?: string;
  facebook?: string;
  linkedin?: string;
  cvUrl?: string;
  intro: Localized;
  about: Localized<string[]>;
  highlights: { icon: "user" | "run" | "feel"; title: Localized; body: Localized }[];
  career: Localized;
}

export type ProjectCategory = "web" | "app" | "game";
export type ProjectStatus = "live" | "development" | "planning";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Hiện thành hàng lớn thay vì card trong lưới. */
  featured?: boolean;
  thumbnail:
    "core" | "forge" | "realm" | "network" | "planner" | "moments" | "voice" | "hanzi" | "tiles" | "cinema" | "receipt" | "badges" | "readme";
  summary: Localized;
  overview: Localized<string[]>;
  features: { title: Localized; body: Localized }[];
  tech: string[];
  /** true khi công nghệ mới là dự kiến, chưa chốt. */
  techPlanned?: boolean;
  sourceUrl?: string;
  liveDemo?: string;
  screenshots?: { src: string; width: number; height: number; alt: Localized; caption: Localized }[];
}

export type SkillGroupId = "frontend" | "backend" | "app" | "tools" | "game";

export interface Skill {
  name: string;
  icon: string;
  /** false: dữ liệu mẫu, chủ sở hữu chưa xác nhận. Xem README. */
  confirmed: boolean;
}

export interface SkillGroup {
  id: SkillGroupId;
  title: Localized;
  body: Localized;
  skills: Skill[];
}

export interface Milestone {
  /** Khoảng thời gian hiện thay cho trạng thái, ví dụ "08/2022 - 12/2024". */
  period?: string;
  /** Dòng phụ dưới tiêu đề, ví dụ bậc học. */
  subtitle?: Localized;
  id: string;
  kind: "education" | "project" | "direction";
  state: "done" | "current" | "next";
  /** Dạng YYYY-MM. Bỏ trống nếu chưa biết chính xác, giao diện sẽ không hiện ngày. */
  date?: string;
  title: Localized;
  body: Localized;
  projectSlug?: string;
}
