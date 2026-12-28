"use client";

import { Lock } from "lucide-react";
import { useDeny } from "@/hooks/useDeny";

/** Nút chưa dùng được: nhấn vào sẽ rung, báo đỏ và nói rõ lý do. */
export function LockedButton({ label, reason, context }: { label: string; reason: string; context: string }) {
  const { denied, deny } = useDeny();
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-disabled="true"
        onClick={(event) => deny(event.currentTarget)}
        className={`inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-200 ${denied ? "text-danger" : "text-muted hover:text-text"}`}
      >
        <Lock size={17} aria-hidden="true" />
        {label}
        <span className="sr-only"> {context}</span>
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute bottom-full left-0 z-20 w-max max-w-60 rounded-md border border-danger bg-[#2a0f18] px-3 py-1.5 text-sm text-[#ffd5da] transition duration-200 ${denied ? "opacity-100" : "translate-y-1 opacity-0"}`}
      >
        {denied && reason}
      </span>
    </span>
  );
}
