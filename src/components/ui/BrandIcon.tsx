import { brandPaths, type BrandIconName } from "./brand-paths";

export function BrandIcon({ name, className = "size-5" }: { name: BrandIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={brandPaths[name]} />
    </svg>
  );
}
