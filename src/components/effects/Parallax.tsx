import type { CSSProperties, ReactNode } from "react";

/** Lớp trôi theo cuộn trang. shift là số px lệch ở mỗi đầu: dương thì nhanh hơn trang, âm thì chậm hơn. */
export function Parallax({ shift, className = "", children, hidden }: { shift: number; className?: string; children?: ReactNode; hidden?: boolean }) {
  return (
    <div className={`parallax ${className}`} style={{ "--shift": `${shift}px` } as CSSProperties} aria-hidden={hidden || undefined}>
      {children}
    </div>
  );
}

/** Ký hiệu code cỡ lớn trôi phía sau một section, mỗi ký hiệu một tốc độ. */
export function CodeBackdrop({ left, right }: { left: string; right: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <Parallax shift={170} className="absolute -right-6 top-[6%]">
        <span className="backdrop-glyph" data-glyph={right} />
      </Parallax>
      <Parallax shift={-120} className="absolute -left-10 bottom-[2%]">
        <span className="backdrop-glyph" data-glyph={left} />
      </Parallax>
      <Parallax shift={260} className="absolute left-[46%] top-1/2">
        <span className="block size-24 rotate-45 border border-primary/25" />
      </Parallax>
      <Parallax shift={-220} className="absolute right-[12%] bottom-[14%]">
        <span className="block size-10 rotate-45 bg-accent/10" />
      </Parallax>
    </div>
  );
}

/** Trường sao ba lớp phía sau toàn trang. */
export function StarField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-clip">
      {[140, 320, 620].map((shift, index) => (
        <div key={shift} className={`parallax-page stars stars-${index}`} style={{ "--shift": `${shift}px` } as CSSProperties} />
      ))}
    </div>
  );
}
