"use client";

import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpanderProps {
  label: string;
  openLabel?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

/**
 * Accessible SEO-friendly expander. Uses CSS grid-rows so all hidden content
 * remains mounted in the DOM at all times while keeping the initial view concise.
 */
export function Expander({
  label,
  openLabel,
  defaultOpen = false,
  children,
  className,
  contentClassName,
}: ExpanderProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className={cn("w-full", className)}>
      <button
        id={triggerId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0066FF] shadow-2xs transition-colors hover:border-[#0066FF]/40 hover:bg-[#F4F8FF] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0066FF]"
      >
        <span>{isOpen && openLabel ? openLabel : label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className={cn("pt-4", contentClassName)}>{children}</div>
        </div>
      </div>
    </div>
  );
}
