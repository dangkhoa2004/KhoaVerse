import type Lenis from "lenis";

/** Khoảng chừa cho thanh điều hướng, khớp với scroll-padding-top trong globals.css. */
const HEADER_HEIGHT = 72;
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Cuộn tới phần tử hoặc đầu trang. Dùng Lenis khi đang bật hiệu ứng, ngược lại dùng cuộn của trình duyệt. */
export function scrollToTarget(target: HTMLElement | "top") {
  if (instance) {
    // Tự tính vị trí từ scrollY thật: Lenis cộng thêm scroll-padding và có thể dùng vị trí cũ nếu trang vừa cuộn.
    const top = target === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    instance.scrollTo(top, { duration: 1.1, force: true });
  } else if (target === "top") {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView();
  }
}
