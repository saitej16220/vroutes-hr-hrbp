import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "subtle" | "cyan";
}

export function Badge({
  className,
  variant = "brand",
  ...props
}: BadgeProps) {
  const variants = {
    brand:
      "bg-[#0066FF]/10 text-[#0066FF] border border-[#0066FF]/20",
    subtle:
      "bg-slate-100 text-slate-700 border border-slate-200",
    cyan:
      "bg-[#0AB5FF]/10 text-[#0066FF] border border-[#0AB5FF]/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
