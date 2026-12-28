<p align="center">
  <img src="public/images/logo.svg" width="96" height="96" alt="Logo KV của KhoaVerse">
</p>

<h1 align="center">KhoaVerse</h1>

<p align="center"><strong>Code. Create. Build.</strong></p>

<p align="center">Portfolio 3D tương tác của <a href="https://github.com/dangkhoa2004">Đăng Khoa</a>, Software Developer / Creative Developer, từng học tại FPT Polytechnic Hải Phòng.</p>

![Trang chủ KhoaVerse với mô hình lõi năng lượng 3D](docs/preview.png)

**[Mở KhoaVerse](https://dangkhoa2004.github.io/KhoaVerse/)**

## Tính năng

- Mô hình 3D dựng hoàn toàn bằng code, không tải model. Có thể kéo để xoay, rê chuột để vỏ giáp mở ra và phóng to trong giới hạn.
- Rê hoặc chạm vào chấm sáng Web, Ứng dụng, Game trên quỹ đạo để mọc ra danh sách dự án của nhóm đó.
- Cuộn mượt, parallax trên toàn trang, mưa ký tự matrix, cửa sổ code tự gõ, nút gợn sóng, card nghiêng theo con trỏ. Nút chưa dùng được sẽ rung và báo đỏ kèm lý do.
- Màn mở đầu Splash Reveal, chỉ hiện một lần mỗi phiên. Các khối xuất hiện bằng 7 kiểu 3D và loang màu được bốc ngẫu nhiên, mỗi lần tải trang một khác.
- Tagline đổi độ đậm theo con trỏ và theo nhạc, kèm audio visualizer. Nhạc nền do trình duyệt tự sinh bằng Web Audio, chỉ phát khi bấm nút.
- Nút bật, tắt toàn bộ hiệu ứng trên thanh điều hướng, ghi nhớ lựa chọn.
- PWA: cài được lên điện thoại và máy tính, trang đã xem vẫn mở được khi mất mạng.
- Giao diện tiếng Việt (mặc định) và tiếng Anh, lưu lựa chọn trên trình duyệt.
- Toàn bộ repository công khai trên GitHub, có bộ lọc Web, Ứng dụng, Game và trang chi tiết riêng.
- Tự thay mô hình bằng hình tĩnh khi trình duyệt không chạy được WebGL.
- Dùng được bằng bàn phím, tôn trọng thiết lập giảm chuyển động.
- Metadata, Open Graph, dữ liệu có cấu trúc, sitemap và robots.txt.
- Nút CV, email, Facebook, LinkedIn chỉ hiện khi đã có dữ liệu thật.

## Tech stack

| Phần | Công nghệ |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript strict |
| Giao diện | Tailwind CSS 4, Motion for React, Lenis, Lucide React |
| 3D | Three.js, React Three Fiber, Drei |
| Chất lượng | ESLint 9, Vitest, GitHub Actions |

TypeScript được giữ ở 6.0 và ESLint ở 9 vì `eslint-config-next` 16 chưa hỗ trợ TypeScript từ 6.1 trở lên và một số plugin đi kèm chưa hỗ trợ ESLint 10.

## Cài đặt

Cần Node.js 22.12 trở lên.

```sh
git clone https://github.com/dangkhoa2004/KhoaVerse.git
cd KhoaVerse
npm install
npm run dev
```

Mở <http://localhost:3000>. Lần chạy đầu cần mạng để Next.js tải font từ Google Fonts. Font sau đó được phục vụ từ chính website.

### Lệnh thường dùng

| Lệnh | Việc thực hiện |
| --- | --- |
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` | Tạo bản production |
| `npm start` | Chạy bản production đã build |
| `npm run lint` | Kiểm tra ESLint |
| `npm run typecheck` | Kiểm tra TypeScript |
| `npm test` | Chạy kiểm thử dữ liệu và hình học |
| `npm run check` | Chạy lần lượt cả bốn bước kiểm tra |

## Cấu hình môi trường

Website chạy được mà không cần biến môi trường hay API key. Khi có domain, sao chép `.env.example` thành `.env.local` rồi điền:

| Biến | Tác dụng |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain chính thức, dùng cho canonical, Open Graph, sitemap và robots.txt |

Nếu chưa có domain, sitemap sẽ rỗng và khi build Next.js hiện cảnh báo `metadataBase`. Đây là điều bình thường. Trên Vercel, website tự dùng domain production do Vercel cấp.

## Cấu trúc thư mục

```text
src/
  app/                  Trang, metadata, sitemap, robots, favicon
    projects/[slug]/    Trang chi tiết dự án
  components/
    layout/             Header, Footer, trang lỗi
    sections/           Hero, About, Skills, Projects, Journey, Contact
    projects/           Thumbnail, liên kết và chi tiết dự án
    effects/            Cuộn mượt, parallax, matrix, code tự gõ, card nghiêng
    three/              Mô hình 3D, cảnh, hình tĩnh thay thế
    ui/                 Logo, icon, hiệu ứng xuất hiện
  data/                 profile, projects, skills, journey
  dictionaries/         Nhãn giao diện vi và en
  hooks/  lib/  types/
public/images/          Ảnh dự án, ảnh Open Graph, logo
tests/                  Kiểm thử Vitest
```

## Chỉnh sửa nội dung

Nội dung song ngữ có dạng `{ vi: "...", en: "..." }`. Thiếu một ngôn ngữ, TypeScript sẽ báo lỗi.

### Hồ sơ, CV và avatar

Sửa [`src/data/profile.ts`](src/data/profile.ts).

- **Avatar:** đặt ảnh vuông vào `public/images/avatar.webp`, rồi điền `avatar: "/images/avatar.webp"`. Khi chưa có ảnh, khung hiển thị logo KV.
- **CV:** đặt tệp vào `public/cv.pdf`, rồi điền `cvUrl: "/cv.pdf"`. Nút Tải CV sẽ xuất hiện ở đầu trang.

### Liên hệ

Điền `email`, `facebook` hoặc `linkedin` trong `profile.ts`. Có email thì nút Gửi email và Sao chép email tự xuất hiện. Khi chưa có, GitHub là kênh liên hệ chính.

Website không có form liên hệ vì chưa có dịch vụ gửi thư. Nếu muốn thêm, hãy tạo Route Handler trong `src/app/api/contact/`, gọi dịch vụ email từ phía máy chủ, giữ khóa trong biến môi trường không có tiền tố `NEXT_PUBLIC_`, và chỉ báo thành công khi dịch vụ xác nhận đã nhận thư.

### Thêm dự án

Thêm một mục vào [`src/data/projects.ts`](src/data/projects.ts). Trang `/projects/<slug>` và sitemap được tạo tự động.

- `slug` chỉ gồm chữ thường không dấu, số và dấu gạch ngang.
- `category` là `web`, `app` hoặc `game`. Dự án tự xuất hiện trên quỹ đạo tương ứng của mô hình 3D.
- `featured: true` hiện dự án thành hàng lớn, bỏ trống thì nằm trong lưới.
- `status` là `live`, `development` hoặc `planning`.
- `thumbnail: "core"` dùng hình lõi năng lượng. Muốn hình riêng, vẽ thêm trong [`small-scenes.tsx`](src/components/projects/small-scenes.tsx).
- Chỉ điền `sourceUrl` và `liveDemo` khi có URL thật. Nếu bỏ trống, nút Mã nguồn (và Dùng thử với dự án web) chuyển sang trạng thái khóa.
- Đặt ảnh chụp vào `public/images/projects/` rồi khai báo trong `screenshots`.

### Kỹ năng và hành trình

- [`src/data/skills.ts`](src/data/skills.ts): mục có `confirmed: false` là dữ liệu mẫu cần xác nhận. Khi mọi mục đã là `true`, ghi chú ở cuối phần Kỹ năng tự biến mất.
- [`src/data/journey.ts`](src/data/journey.ts): bỏ trống `date` nếu chưa biết chính xác thời gian. Dùng `period` cho khoảng thời gian, ví dụ `08/2022 - 12/2024`.

## Tùy chỉnh mô hình 3D

| Muốn đổi | Sửa ở |
| --- | --- |
| Quỹ đạo, màu, độ nghiêng, tốc độ | [`orbits.ts`](src/components/three/orbits.ts) |
| Tấm giáp, mặt để trống, viền sáng, vệt sáng, hạt | [`shell.ts`](src/components/three/shell.ts) |
| Lõi, độ mở của vỏ, tốc độ xoay, số lượng hạt | [`EnergyCore.tsx`](src/components/three/EnergyCore.tsx) |
| Ánh sáng, camera, độ phân giải | [`HeroScene.tsx`](src/components/three/HeroScene.tsx) |
| Giới hạn phóng to và góc xoay dọc | [`controls.ts`](src/components/three/controls.ts) |

Hình tĩnh trong [`CoreFallback.tsx`](src/components/three/CoreFallback.tsx) dùng chung hình học và quỹ đạo với cảnh 3D. Canvas tạm dừng khi ra khỏi màn hình hoặc khi chuyển tab.

## Tùy chỉnh hiệu ứng

| Muốn đổi | Sửa ở |
| --- | --- |
| Độ mượt khi cuộn (`lerp`) | [`PageEffects.tsx`](src/components/effects/PageEffects.tsx) |
| Khoảng trôi parallax (`shift`), ký hiệu nền | [`Parallax.tsx`](src/components/effects/Parallax.tsx) và từng section |
| Ký tự, tốc độ, màu của matrix | [`MatrixRain.tsx`](src/components/effects/MatrixRain.tsx) |
| Các kiểu reveal ngẫu nhiên | [`reveal-variants.ts`](src/components/effects/reveal-variants.ts) |
| Màn mở đầu | [`Splash.tsx`](src/components/effects/Splash.tsx) và `.splash` trong `globals.css` |
| Tagline và visualizer | [`Soundstage.tsx`](src/components/sections/Soundstage.tsx) |
| Giai điệu, nhịp, âm lượng nhạc nền | [`audio.ts`](src/lib/audio.ts) |
| Tên, icon, lối tắt của ứng dụng cài đặt | [`manifest.ts`](src/app/manifest.ts), ảnh trong `public/images/icons` |
| Cách lưu để dùng ngoại tuyến | [`sw.js`](public/sw.js) |
| Đoạn mã tự gõ | [`CodeWindow.tsx`](src/components/effects/CodeWindow.tsx) |
| Sóng trên nút, thanh cuộn, rung icon | [`globals.css`](src/app/globals.css) |
| Danh sách mọc từ quỹ đạo | [`RepoBranches.tsx`](src/components/three/RepoBranches.tsx) |

## Triển khai GitHub Pages

1. Trong repository, mở **Settings → Pages**, đặt **Source** là **GitHub Actions**. Nếu để **Deploy from a branch**, GitHub sẽ hiển thị README thay vì website.
2. Mỗi lần push lên `main`, [`pages.yml`](.github/workflows/pages.yml) tự build bản tĩnh và triển khai lên `https://<tài khoản>.github.io/<tên repository>/`.

Bản này không có header bảo mật và tối ưu ảnh tự động vì GitHub Pages chỉ phục vụ tệp tĩnh.

## Triển khai Vercel

1. Đẩy mã nguồn lên GitHub.
2. Trên [Vercel](https://vercel.com/new), chọn **Import** repository `KhoaVerse`. Vercel tự nhận diện Next.js, giữ nguyên cấu hình mặc định.
3. Nếu có domain riêng, thêm `NEXT_PUBLIC_SITE_URL` trong **Settings → Environment Variables**.
4. Chọn **Deploy**. Các lần push sau lên nhánh `main` sẽ tự triển khai.

## Đóng góp và chính sách

- [Hướng dẫn đóng góp](CONTRIBUTING.md)
- [Quy tắc ứng xử](CODE_OF_CONDUCT.md)
- [Chính sách bảo mật](SECURITY.md)
- [Khả năng truy cập](ACCESSIBILITY.md)

## Giấy phép

Mã nguồn dùng [giấy phép MIT](LICENSE). Giấy phép này không áp dụng cho các tài nguyên sau:

- **Font:** Saira và Be Vietnam Pro theo SIL Open Font License 1.1. Tệp font không nằm trong repository, nhưng bản build tải về và phân phối cùng website, vì vậy giấy phép được lưu ở [OFL.txt](OFL.txt).
- **Logo công nghệ:** đường vẽ từ [Simple Icons](https://simpleicons.org) (CC0 1.0). Tên và nhãn hiệu thuộc về chủ sở hữu tương ứng.
- **Ảnh chụp dự án:** ảnh giao diện KhoaForge, VoxLabs và Badge Preview Service của Đăng Khoa.
- **Icon giao diện:** [Lucide](https://lucide.dev) (ISC).
- **Quy tắc ứng xử:** dựa trên [Contributor Covenant](https://www.contributor-covenant.org) (CC BY 4.0).

## Tác giả

**Đăng Khoa**, [github.com/dangkhoa2004](https://github.com/dangkhoa2004)

Dự án khác: [KhoaForge](https://github.com/dangkhoa2004/KhoaForge), nền tảng tài nguyên giao diện dành cho lập trình viên.
