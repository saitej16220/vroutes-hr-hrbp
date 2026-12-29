"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  Network,
  RefreshCw,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { ServiceArea } from "@/data/hrbp-content";

const ICON_MAP = {
  briefcase: Briefcase,
  sitemap: Network,
  trending: TrendingUp,
  users: Users,
  award: Award,
  heartHandshake: HeartHandshake,
  refresh: RefreshCw,
  barChart: BarChart3,
};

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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          Click any service card to expand the full scope checklist.
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0066FF] transition-all duration-200 hover:scale-[1.02] hover:border-[#0066FF]/40 hover:bg-[#EEF5FF] hover:shadow-xs cursor-pointer"
        >
          {expandedAll ? "Collapse All" : "Expand All 8 Services"}
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        {areas.map((area, idx) => {
          const Icon = ICON_MAP[area.iconName];
          const isOpen = expandedAll || openId === area.id;
          const panelId = `service-panel-${area.id}`;
          const triggerId = `service-trigger-${area.id}`;
          // Remove leading "1. " so there is no duplicate numbering
          const cleanTitle = area.title.replace(/^\d+\.\s*/, "");

          return (
            <Reveal
              key={area.id}
              delayMs={(idx % 2) * 80}
              className="self-start h-fit"
            >
              <Card
                className={cn(
                  "group card-lift self-start h-fit overflow-hidden rounded-[20px] bg-white",
                  isOpen
                    ? "border-[#0066FF]/40 shadow-[0_14px_34px_-12px_rgba(0,102,255,0.16)]"
                    : "border-slate-200/80 hover:border-[#0AB5FF]"
                )}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(area.id)}
                  className="flex w-full flex-col items-start p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0066FF]"
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "card-badge-scale flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-200",
                        isOpen
                          ? "bg-[#0066FF] text-white"
                          : "bg-gradient-to-br from-[#0066FF]/10 to-[#38E1FF]/20 text-[#0066FF] group-hover:from-[#0066FF] group-hover:to-[#0AB5FF] group-hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-transform duration-300",
                        isOpen &&
                          "rotate-180 border-[#0066FF]/30 bg-[#EEF5FF] text-[#0066FF]"
                      )}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <p className="mt-4 text-base font-bold text-[#0B1220] sm:text-lg">
                    {cleanTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {area.shortSummary}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066FF] sm:text-sm">
                    {isOpen ? "Hide scope details" : "Explore service"}
                    <ArrowRight
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        !isOpen && "group-hover:translate-x-1"
                      )}
                      aria-hidden="true"
                    />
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
                    <div className="border-t border-slate-100 bg-[#F8FAFC] px-6 py-5">
                      <p className="mb-3 text-xs font-medium text-slate-700 sm:text-sm">
                        {area.description}
                      </p>
                      <ul className="space-y-2">
                        {area.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {area.relatedLink && (
                        <p className="mt-4 rounded-xl border border-[#0066FF]/15 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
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
