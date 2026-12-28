import { LogoMark } from "@/components/ui/Logo";

/**
 * Màn mở đầu: logo KV hiện ra, rồi ba lớp màu loang mở như giọt nước để lộ trang.
 * Chạy hoàn toàn bằng CSS nên không chờ JavaScript, không chặn thao tác, và chỉ hiện một lần mỗi phiên.
 */
export function Splash() {
  return (
    <div aria-hidden="true" className="splash">
      <div className="splash-layer bg-accent [animation-delay:940ms]" />
      <div className="splash-layer bg-primary [animation-delay:840ms]" />
      <div className="splash-layer bg-bg [animation-delay:740ms]" />
      <div className="splash-mark">
        <LogoMark className="size-28 sm:size-36" />
      </div>
    </div>
  );
}

/** Chạy trước khi vẽ trang để không nháy: đọc lựa chọn hiệu ứng và xem phiên này đã có màn mở đầu chưa. */
export const bootScript = `try{var d=document.documentElement.dataset,s=localStorage.getItem("khoaverse:effects"),on=s?s==="on":!matchMedia("(prefers-reduced-motion: reduce)").matches;d.motion=on?"on":"off";if(!on||sessionStorage.getItem("khoaverse:splash"))d.splash="off";else sessionStorage.setItem("khoaverse:splash","1")}catch(e){}`;
