import { cn } from "../../utils/cn";
import type { ReactNode } from "react";
interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "teal" | "yellow" | "red"|"tealStrong";
}
export function Badge({ children, className, variant = "default" }: BadgeProps) {
  const styles: Record<string, string> = {
    default:
      "border-neutral-700 bg-neutral-900/80 text-neutral-200",
    teal: "border-teal-700/60 bg-teal-950/70 text-teal-300",  
    tealStrong: "border-[#00AC7B80] bg-[#00AC7B1A] text-[#00AC7B]",
    yellow:
      "border-yellow-700/40 bg-yellow-950/60 text-yellow-300",
    red: "border-red-800/40 bg-red-950/40 text-red-400",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors duration-300",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}