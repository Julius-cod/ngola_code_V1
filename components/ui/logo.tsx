import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 text-ink-950 dark:text-white",
        className
      )}
      aria-label="NGOLA CODE — página inicial"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition-transform duration-300 group-hover:-rotate-6">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 0L16 8L8 16L0 8L8 0Z"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path d="M8 3.5L12.5 8L8 12.5L3.5 8L8 3.5Z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-[15px] font-semibold leading-none tracking-tight">
        NGOLA<span className="text-brand-600 dark:text-brand-400">CODE</span>
      </span>
    </Link>
  );
}
