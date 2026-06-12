import { cn } from "../../utils/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";
type Variant = "gradient" | "outline" | "solid" | "ghost";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}
export function Button({
  variant = "outline",
  children,
  className,
  ...rest
}: ButtonProps) {
if (variant === "gradient") {
  return (
    <button {...rest} className={cn("gradient-ring group inline-flex", className)}>
      <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-300 group-hover:bg-[#111111] sm:text-base">
        {children}
      </span>
    </button>
  );
}
  if (variant === "solid") {
    return (
      <button
        {...rest}
        className={cn(
          "inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:bg-neutral-100 active:scale-100",
          className
        )}
      >
        {children}
      </button>
    );
  }
  if (variant === "ghost") {
    return (
      <button
        {...rest}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-neutral-400 transition-colors duration-300 hover:text-white",
          className
        )}
      >
        {children}
      </button>
    );
  }
  return (
    <button
      {...rest}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-neutral-400 hover:bg-white/5",
        className
      )}
    >
      {children}
    </button>
  );
}