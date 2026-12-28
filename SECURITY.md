# Chính sách bảo mật

## Phiên bản được hỗ trợ

Chỉ phiên bản mới nhất trên nhánh `main` được sửa lỗi bảo mật.

## Báo cáo lỗ hổng

**Không đăng chi tiết lỗ hổng trong issue, pull request hoặc bình luận công khai.**

1. Mở tab [Security](https://github.com/dangkhoa2004/KhoaVerse/security) của repository và chọn **Report a vulnerability** để gửi báo cáo riêng tư.
2. Nếu không thấy nút này, chức năng báo cáo riêng tư chưa được bật. Hãy tạo issue chỉ ghi rằng bạn cần một kênh liên hệ riêng về bảo mật, **không kèm chi tiết**, và chờ phản hồi.

Dự án hiện chưa công bố email bảo mật riêng.

## Thông tin cần cung cấp

- Mô tả lỗ hổng và mức ảnh hưởng.
- Các bước tái hiện, hoặc đoạn mã minh họa tối thiểu.
- Đường dẫn, tệp hoặc commit liên quan.
- Trình duyệt, hệ điều hành và phiên bản.
- Gợi ý cách khắc phục, nếu có.

Hãy che khóa, token, cookie và dữ liệu cá nhân trước khi gửi.

## Phạm vi

Trong phạm vi:

- Mã nguồn trong repository này.
- Website KhoaVerse do chủ dự án triển khai.
- Cấu hình GitHub Actions của repository.

Ngoài phạm vi:

- Lỗ hổng của GitHub, Vercel hoặc trình duyệt. Hãy báo trực tiếp cho nhà cung cấp.
- Lỗ hổng của thư viện bên thứ ba khi không ảnh hưởng đến KhoaVerse.
- Tấn công từ chối dịch vụ, spam và lừa đảo phi kỹ thuật.
- Kết quả quét tự động không chứng minh được ảnh hưởng.

## Quy trình xử lý

Đây là dự án cá nhân nên không cam kết thời hạn cố định. Báo cáo hợp lệ sẽ được xác nhận, sửa trên `main`, rồi mới công bố chi tiết. Người báo cáo được ghi nhận nếu muốn.

Khi kiểm thử, vui lòng không truy cập hay thay đổi dữ liệu của người khác và không làm gián đoạn dịch vụ.

## Thông tin bí mật

KhoaVerse không cần API key để chạy, không có tài khoản người dùng và không thu thập dữ liệu. Trình duyệt chỉ lưu lựa chọn ngôn ngữ trong `localStorage`. Không commit `.env`, khóa hoặc mật khẩu. Biến có tiền tố `NEXT_PUBLIC_` sẽ hiển thị công khai trong trình duyệt.
