import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  description,
  align = "left",
  tone = "light",
  className,
  id,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em]",
            isDark ? "text-[#38E1FF]" : "text-[#0AB5FF]"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-[2px] w-6 rounded-full",
              isDark ? "bg-[#38E1FF]" : "bg-[#0066FF]"
            )}
          />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "text-2xl font-bold tracking-tight sm:text-3xl lg:text-[36px] lg:leading-[1.16]",
          isDark ? "text-white font-serif tracking-normal" : "text-[#0B1220]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <h3
          className={cn(
            "mt-3 text-base font-semibold sm:text-lg lg:text-xl",
            isDark ? "text-[#38E1FF]" : "text-[#0066FF]"
          )}
        >
          {subtitle}
        </h3>
      )}
      {description && (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            isDark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
