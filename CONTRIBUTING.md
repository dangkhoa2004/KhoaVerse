# Đóng góp cho KhoaVerse

Cảm ơn bạn đã quan tâm. Khi tham gia, bạn đồng ý với [Quy tắc ứng xử](CODE_OF_CONDUCT.md).

KhoaVerse là portfolio cá nhân, nên phù hợp nhất là các đóng góp sửa lỗi, cải thiện khả năng truy cập, hiệu năng, bản dịch và tài liệu. Thông tin cá nhân và nội dung dự án do Đăng Khoa quyết định.

## Báo lỗi và đề xuất

Tìm trong [danh sách issue](https://github.com/dangkhoa2004/KhoaVerse/issues) trước để tránh trùng, rồi tạo issue theo mẫu. Với lỗi bảo mật, làm theo [Chính sách bảo mật](SECURITY.md), không đăng công khai. Với thay đổi lớn, hãy mở issue để thống nhất trước khi viết code.

## Fork và clone

1. Fork repository trên GitHub.
2. Clone bản fork và cài dependencies:

```sh
git clone https://github.com/<tên-của-bạn>/KhoaVerse.git
cd KhoaVerse
git remote add upstream https://github.com/dangkhoa2004/KhoaVerse.git
npm install
npm run dev
```

## Đặt tên nhánh

Tạo nhánh từ `main` theo dạng `<loại>/<mô-tả-ngắn>`, ví dụ `feat/project-search`, `fix/mobile-menu-focus`, `docs/deploy-guide`.

## Commit

Theo [Conventional Commits](https://www.conventionalcommits.org): `<loại>: <mô tả>`.

| Loại | Dùng khi |
| --- | --- |
| `feat` | Thêm tính năng |
| `fix` | Sửa lỗi |
| `docs` | Chỉ sửa tài liệu |
| `style` | Thay đổi giao diện hoặc định dạng |
| `refactor` | Sắp xếp lại code, không đổi hành vi |
| `perf` | Cải thiện hiệu năng |
| `test` | Thêm hoặc sửa kiểm thử |
| `chore` | Dependencies, CI, cấu hình |

## Quy ước viết code

- TypeScript strict, không dùng `any`.
- Nội dung cá nhân, dự án, kỹ năng đặt trong `src/data/`. Nhãn giao diện đặt trong `src/dictionaries/`, luôn đủ tiếng Việt và tiếng Anh.
- Dùng màu và lớp có sẵn trong `src/app/globals.css` trước khi thêm mới.
- Phần tử tương tác phải dùng được bằng bàn phím và có tên cho trình đọc màn hình.
- Hiệu ứng mới phải tôn trọng `prefers-reduced-motion`.
- Trong cảnh 3D, không tạo object mới ở mỗi khung hình và phải giải phóng geometry, material, texture tự tạo.
- Không thêm link giả, dữ liệu bịa hoặc nút không hoạt động.

## Kiểm thử

```sh
npm run check
```

Lệnh này chạy lint, typecheck, test và production build, giống CI. Nếu thay đổi giao diện, hãy xem thêm ở cỡ điện thoại và máy tính, cả hai ngôn ngữ.

## Pull request

1. Đồng bộ với `upstream/main`.
2. Đẩy nhánh lên fork và mở pull request vào `main`.
3. Mô tả thay đổi, lý do, và liên kết issue nếu có.
4. Chờ CI đạt rồi trao đổi theo góp ý.

### Checklist trước khi gửi

- [ ] `npm run check` đạt.
- [ ] Pull request chỉ giải quyết một việc.
- [ ] Nội dung mới có cả tiếng Việt và tiếng Anh.
- [ ] Đã thử bằng bàn phím và ở cỡ điện thoại nếu có đổi giao diện.
- [ ] Kèm ảnh chụp nếu có đổi giao diện.
- [ ] Không có tệp `.env`, khóa API hay thông tin riêng tư.

Đóng góp của bạn được phát hành theo [giấy phép MIT](LICENSE) của dự án.
