import { useId } from "react";

/** Biểu tượng KV: chân chữ K đồng thời là nét trái của chữ V. Đồng bộ với src/app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="24" y1="30" x2="60" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path fill="#8b5cf6" d="M4 8h10v48H4zM17 30 29 8h11L25.5 34.5z" />
      <path fill={`url(#${id})`} d="M17 32.500 22.700 32.500 36 40.500 49 8H60L40.500 56H30z" />
    </svg>
  );
}

/** compact: nhường chỗ cho nút dừng nhạc trên màn hình nhỏ. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="size-8" />
      <span
        className={`font-display text-lg font-semibold tracking-tight max-[359px]:sr-only ${compact ? "max-sm:sr-only" : ""} [font-stretch:112%]`}
      >
        KhoaVerse
      </span>
    </span>
  );
}
