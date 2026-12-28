import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";

/** Cần cho bản xuất tĩnh trên GitHub Pages. */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: asset("/"),
    name: `${profile.brand}, portfolio của ${profile.name}`,
    short_name: profile.brand,
    description: "Portfolio 3D tương tác của Đăng Khoa: website, ứng dụng và game.",
    lang: "vi",
    start_url: asset("/"),
    scope: asset("/"),
    display: "standalone",
    background_color: "#080b16",
    theme_color: "#080b16",
    categories: ["portfolio", "productivity"],
    icons: [
      { src: asset("/images/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/images/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: asset("/images/icons/maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    screenshots: [
      { src: asset("/images/og.png"), sizes: "1200x630", type: "image/png", form_factor: "wide", label: "Trang chủ với mô hình 3D" },
      { src: asset("/images/pwa-mobile.webp"), sizes: "780x1688", type: "image/webp", form_factor: "narrow", label: "Trang chủ trên điện thoại" },
    ],
    shortcuts: [
      { name: "Dự án", url: asset("/#projects") },
      { name: "Liên hệ", url: asset("/#contact") },
    ],
  };
}
