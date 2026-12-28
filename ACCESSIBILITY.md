# Khả năng truy cập

KhoaVerse hướng tới việc ai cũng đọc và sử dụng được, kể cả khi không thấy hoặc không chạy được mô hình 3D. Mục tiêu của dự án là [WCAG 2.2](https://www.w3.org/TR/WCAG22/) mức AA. Đây là mục tiêu, không phải chứng nhận tuân thủ.

## Đã hỗ trợ

- **Bàn phím:** mọi liên kết và nút đều truy cập được. Có liên kết bỏ qua điều hướng. Menu di động đóng bằng phím Escape và trả focus về nút mở.
- **Focus:** viền cyan rõ ràng trên nền tối.
- **Trình đọc màn hình:** HTML ngữ nghĩa, vùng và tiêu đề có tên, nút trạng thái dùng `aria-pressed`, mục đang xem dùng `aria-current`, thuộc tính `lang` đổi theo ngôn ngữ.
- **Tương phản:** màu chữ được chọn để đạt ít nhất 4,5:1 trên nền tương ứng. Trạng thái luôn có chữ, không chỉ dựa vào màu.
- **Giảm chuyển động:** khi hệ thống bật giảm chuyển động, mô hình không tự xoay, trang cuộn tức thì và hiệu ứng trượt bị tắt.
- **Thay thế WebGL:** nếu không có WebGL, cảnh 3D lỗi hoặc trình duyệt thu hồi tài nguyên đồ họa, website hiện hình tĩnh kèm thông báo. Mô hình có mô tả bằng chữ và không chứa thông tin chỉ xem được trong 3D.
- **Không có JavaScript:** nội dung tiếng Việt vẫn đọc được.

## Kết quả kiểm thử

Thực hiện ngày 28/12/2026 trên bản production, Chrome, Windows 11:

| Hạng mục | Kết quả |
| --- | --- |
| axe-core (WCAG 2.0 đến 2.2 A, AA và best practices) trên trang chủ, hai trang dự án và trang 404 | 0 vi phạm. Vài phần tử trên nền gradient không đo tương phản tự động được |
| Liên kết bỏ qua điều hướng, Escape đóng menu và trả focus | Đạt |
| Không tràn ngang ở chiều rộng 320, 375, 600, 768, 1024, 1280 px | Đạt |
| Tắt WebGL và mất WebGL context | Hiện hình tĩnh kèm thông báo |
| Bật giảm chuyển động | Mô hình đứng yên, canvas ngừng vẽ khi không tương tác |
| Tắt JavaScript | Nội dung vẫn hiện |

Kiểm tra tự động chỉ phát hiện được một phần vấn đề về khả năng truy cập.

## Giới hạn đã biết

- Chưa thử với người dùng thật hoặc bằng trình đọc màn hình như NVDA, JAWS, VoiceOver, TalkBack.
- Chưa thử trên Safari, Firefox và điện thoại thật.
- Xoay mô hình cần chuột hoặc cảm ứng. Phóng to, thu nhỏ và làm nổi quỹ đạo có nút dùng được bằng bàn phím. Việc xoay chỉ để trang trí.
- HTML ban đầu luôn là tiếng Việt. Người chọn tiếng Anh có thể thấy tiếng Việt trong chốc lát khi tải trang, và tiêu đề tab vẫn là tiếng Việt.
- Ảnh chụp KhoaForge có chữ nằm trong ảnh. Nội dung chính của ảnh được mô tả trong văn bản thay thế.

## Báo lỗi

Tạo [issue](https://github.com/dangkhoa2004/KhoaVerse/issues/new/choose) theo mẫu báo lỗi và ghi rõ trang gặp lỗi, thao tác, trình duyệt, hệ điều hành và công nghệ hỗ trợ đang dùng. Lỗi khiến người dùng không đọc hoặc không thao tác được sẽ được ưu tiên.
