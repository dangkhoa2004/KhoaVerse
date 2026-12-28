import type { NextConfig } from "next";

/** GitHub Pages chỉ phục vụ tệp tĩnh và đặt website trong thư mục con mang tên repository. */
const basePath = process.env.PAGES_BASE_PATH ?? "";
const staticExport = basePath !== "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Có package-lock.json ở thư mục cha cũng không làm Next đoán nhầm gốc dự án.
  turbopack: { root: import.meta.dirname },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { formats: ["image/avif", "image/webp"], unoptimized: staticExport },
  ...(staticExport ? { output: "export", basePath, trailingSlash: true } : { headers }),
};

async function headers() {
  return [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
  ];
}

export default nextConfig;
