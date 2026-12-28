function resolveSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!raw) return undefined;
  try {
    const { origin, pathname } = new URL(raw.includes("://") ? raw : `https://${raw}`);
    return origin + pathname.replace(/\/+$/, "");
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL không hợp lệ: "${raw}". Ví dụ đúng: https://ten-mien-cua-ban`);
  }
}

/** undefined khi chưa cấu hình domain: canonical và sitemap sẽ được bỏ qua. */
export const siteUrl = resolveSiteUrl();

/** next/image và thẻ a không tự thêm thư mục con khi website nằm ở dạng ten-mien/KhoaVerse. */
export const asset = (path: string) => (path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : path);
