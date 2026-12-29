import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  description,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Badge variant="cyan" className="mb-3">
          {eyebrow}
        </Badge>
      )}
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl lg:text-[34px] lg:leading-tight"
      >
        {title}
      </h2>
      {subtitle && (
        <h3 className="mt-3 text-base font-semibold text-[#0066FF] sm:text-lg lg:text-xl">
          {subtitle}
        </h3>
      )}
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
