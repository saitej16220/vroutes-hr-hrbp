"use client";

import React, { useState } from "react";
import {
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
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "workforce-planning": true,
    "organisation-effectiveness": true,
  });

  const allExpanded = areas.every((area) => openIds[area.id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const area of areas) {
        next[area.id] = true;
      }
      setOpenIds(next);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          Select any service area below to view detailed scope activities.
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-[#F4F8FF] transition-colors cursor-pointer"
        >
          {allExpanded ? "Collapse All Scope Details" : "Expand All Scope Details"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {areas.map((area) => {
          const Icon = ICON_MAP[area.iconName];
          const isOpen = Boolean(openIds[area.id]);
          const panelId = `service-panel-${area.id}`;
          const triggerId = `service-trigger-${area.id}`;

          return (
            <Card
              key={area.id}
              className={cn(
                "overflow-hidden transition-all duration-200",
                isOpen
                  ? "border-[#0066FF]/35 shadow-[0_12px_32px_-12px_rgba(0,102,255,0.14)]"
                  : "hover:border-slate-300"
              )}
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(area.id)}
                className="flex w-full items-start justify-between gap-4 p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0066FF]"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isOpen
                        ? "bg-[#0066FF] text-white"
                        : "bg-[#EEF5FF] text-[#0066FF]"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-bold text-[#0B1220] sm:text-lg">
                      {area.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {area.description}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#0066FF]">
                      {area.shortSummary}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-transform duration-200",
                    isOpen && "rotate-180 border-[#0066FF]/30 bg-[#EEF5FF] text-[#0066FF]"
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              {/* CSS grid-rows transition keeps all bullets in the DOM for SEO */}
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
                  <div className="border-t border-slate-100 bg-[#F8FAFC]/80 px-6 py-5">
                    <ul className="space-y-2.5">
                      {area.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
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
                      <p className="mt-4 rounded-xl border border-[#0066FF]/15 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
          );
        })}
      </div>
    </div>
  );
}
