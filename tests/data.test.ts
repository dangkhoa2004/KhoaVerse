import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { journey } from "@/data/journey";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { dictionaries } from "@/dictionaries";

const publicFile = (path: string) => existsSync(join(process.cwd(), "public", path));

/** Mọi chuỗi trong object, kèm đường dẫn để báo lỗi dễ đọc. */
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, child]) => strings(child, `${path}.${key}`));
  return [];
}

describe("dữ liệu dự án", () => {
  it("có slug duy nhất và hợp lệ", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("chỉ dùng liên kết https, không dùng link giữ chỗ", () => {
    const urls = [...projects.flatMap((p) => [p.sourceUrl, p.liveDemo]), profile.github, profile.facebook, profile.linkedin];
    for (const url of urls.filter((u): u is string => Boolean(u))) {
      expect(new URL(url).protocol).toBe("https:");
      expect(url).not.toMatch(/example\.|localhost|\.\.\./);
    }
  });

  it("không gắn liên kết mã nguồn cho Tinh Linh Giới", () => {
    expect(getProject("tinh-linh-gioi")?.sourceUrl).toBeUndefined();
  });

  it("mọi ảnh và tệp nội bộ đều tồn tại trong public", () => {
    const files = [...projects.flatMap((p) => p.screenshots?.map((s) => s.src) ?? []), profile.avatar, profile.cvUrl];
    for (const file of files) if (file?.startsWith("/")) expect(publicFile(file), file).toBe(true);
  });
});

describe("hành trình và kỹ năng", () => {
  it("chỉ trỏ tới dự án có thật và dùng ngày đúng định dạng", () => {
    for (const item of journey) {
      if (item.projectSlug) expect(getProject(item.projectSlug), item.id).toBeDefined();
      if (item.date) expect(item.date).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
  });

  it("không lặp kỹ năng", () => {
    const names = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name));
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("bản dịch", () => {
  it("không có chuỗi rỗng trong từ điển và dữ liệu", () => {
    for (const [path, value] of strings({ dictionaries, projects, journey, skillGroups, profile })) {
      expect(value.trim(), path).not.toBe("");
    }
  });
});
