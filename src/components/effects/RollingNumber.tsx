/** Số lăn như công tơ mét khi giá trị đổi. Người dùng trình đọc màn hình nhận chữ thường ở nơi khác. */
export function RollingNumber({ value }: { value: number }) {
  const digits = String(value).padStart(2, "0").split("");
  return (
    <span aria-hidden="true" className="inline-flex h-[1em] overflow-clip leading-none tabular-nums">
      {digits.map((digit, index) => (
        <span
          key={index}
          className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.2,1.2,0.3,1)]"
          style={{ transform: `translateY(-${digit}em)` }}
        >
          {Array.from({ length: 10 }, (_, number) => (
            <span key={number} className="h-[1em]">
              {number}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
