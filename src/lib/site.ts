function resolveSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!raw) return undefined;
  try {
    return new URL(raw.includes("://") ? raw : `https://${raw}`).origin;
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL không hợp lệ: "${raw}". Ví dụ đúng: https://ten-mien-cua-ban`);
  }
}

/** undefined khi chưa cấu hình domain: canonical và sitemap sẽ được bỏ qua. */
export const siteUrl = resolveSiteUrl();
