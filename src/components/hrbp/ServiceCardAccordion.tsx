"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { ServiceArea } from "@/data/hrbp-content";

interface ServiceCardAccordionProps {
  areas: ServiceArea[];
}

export function ServiceCardAccordion({ areas }: ServiceCardAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [expandedAll, setExpandedAll] = useState(false);

  const toggleItem = (id: string) => {
    if (expandedAll) {
      setExpandedAll(false);
      setOpenId(id);
      return;
    }
    setOpenId((prev) => (prev === id ? null : id));
  };

  const toggleAll = () => {
    setExpandedAll((prev) => !prev);
    setOpenId(null);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          Click any service card to expand the full scope checklist.
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0066FF] transition-all duration-200 hover:scale-[1.02] hover:border-[#0066FF]/40 hover:bg-[#F4F8FF] hover:shadow-xs cursor-pointer"
        >
          {expandedAll ? "Collapse All" : "Expand All 8 Services"}
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {areas.map((area, idx) => {
          const isOpen = expandedAll || openId === area.id;
          const panelId = `service-panel-${area.id}`;
          const triggerId = `service-trigger-${area.id}`;
          // Keep only the "01" badge, strip any leading "1. " from the title
          const cleanTitle = area.title.replace(/^\d+\.\s*/, "");

          return (
            <Reveal
              key={area.id}
              delayMs={(idx % 2) * 80}
              className="self-start h-fit"
            >
              <Card
                className={cn(
                  "group card-lift self-start h-fit overflow-hidden",
                  isOpen
                    ? "border-[#0066FF]/35 shadow-[0_12px_32px_-12px_rgba(0,102,255,0.14)]"
                    : "hover:border-[#0AB5FF]"
                )}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(area.id)}
                  className="flex w-full items-start justify-between gap-3 p-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0066FF]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={cn(
                        "card-badge-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors",
                        isOpen
                          ? "bg-[#0066FF] text-white"
                          : "bg-[#EEF5FF] text-[#0066FF]"
                      )}
                    >
                      {area.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0B1220] sm:text-base">
                        {cleanTitle}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {area.shortSummary}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-transform duration-300",
                      isOpen &&
                        "rotate-180 border-[#0066FF]/30 bg-[#EEF5FF] text-[#0066FF]"
                    )}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                </button>

                {/* CSS grid-rows + opacity keeps full description + all bullets in DOM for SEO */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 bg-[#F8FAFC]/80 px-5 py-4">
                      <p className="mb-3 text-xs font-medium text-slate-700 sm:text-sm">
                        {area.description}
                      </p>
                      <ul className="space-y-2">
                        {area.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {area.relatedLink && (
                        <p className="mt-3.5 rounded-xl border border-[#0066FF]/15 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                          {area.relatedLink.prefixText}
                          <a
                            href={area.relatedLink.href}
                            className="font-semibold text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
                          >
                            {area.relatedLink.label}
                          </a>
                          {area.relatedLink.suffixText}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
