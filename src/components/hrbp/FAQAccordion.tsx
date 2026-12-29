"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { HRBP_FAQS } from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function FAQAccordion() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const allExpanded = HRBP_FAQS.every((faq) => openIds[faq.id]);

  const toggleFaq = (id: string) => {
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
      for (const faq of HRBP_FAQS) {
        next[faq.id] = true;
      }
      setOpenIds(next);
    }
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-h2"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Section 12 · Frequently Asked Questions"
            id="faq-h2"
            title="Frequently Asked Questions About HR Business Partner Services"
          />
          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-auto shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-[#F4F8FF] transition-colors cursor-pointer"
          >
            {allExpanded ? "Collapse All FAQs" : "Expand All 18 FAQs"}
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {HRBP_FAQS.map((faq) => {
            const isOpen = Boolean(openIds[faq.id]);
            const triggerId = `${faq.id}-trigger`;
            const panelId = `${faq.id}-panel`;

            return (
              <div
                key={faq.id}
                className={cn(
                  "rounded-2xl border transition-all duration-200",
                  isOpen
                    ? "border-[#0066FF]/35 bg-[#F8FAFF] shadow-xs"
                    : "border-slate-200 bg-white hover:border-slate-300"
                )}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#0066FF]"
                >
                  <span className="text-sm font-semibold text-[#0B1220] sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-transform duration-200",
                      isOpen &&
                        "rotate-180 border-[#0066FF]/30 bg-[#0066FF] text-white"
                    )}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* CSS grid-rows keeps all 18 FAQ answers present in the DOM for SEO */}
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
                    <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:py-5 sm:text-base">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
