"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { HRBP_FAQS } from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [expandedAll, setExpandedAll] = useState(false);

  const toggleFaq = (id: string) => {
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
    <section
      id="faqs"
      aria-labelledby="faq-h2"
      className="bg-[#F4F8FF] py-14 sm:py-20 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              id="faq-h2"
              title="Frequently Asked Questions About HR Business Partner Services"
            />
            <button
              type="button"
              onClick={toggleAll}
              className="self-start sm:self-auto shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0066FF] transition-all duration-200 hover:scale-[1.02] hover:border-[#0066FF]/40 hover:bg-[#EEF5FF] hover:shadow-xs cursor-pointer"
            >
              {expandedAll ? "Collapse All" : "Expand All 18 FAQs"}
            </button>
          </div>
        </Reveal>

        {/* 2-column white rounded accordion cards */}
        <div className="mt-9 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {HRBP_FAQS.map((faq) => {
            const isOpen = expandedAll || openId === faq.id;
            const triggerId = `${faq.id}-trigger`;
            const panelId = `${faq.id}-panel`;

            return (
              <div
                key={faq.id}
                className={cn(
                  "self-start h-fit rounded-2xl border bg-white transition-all duration-200",
                  isOpen
                    ? "border-[#0066FF]/40 shadow-[0_10px_28px_-10px_rgba(0,102,255,0.14)]"
                    : "border-slate-200/90 hover:border-[#0AB5FF]"
                )}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#0066FF]"
                >
                  <span className="text-sm font-bold text-[#0B1220] sm:text-[15px]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#0066FF] transition-all duration-300",
                      isOpen && "rotate-180 bg-[#0066FF] text-white"
                    )}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* CSS grid-rows + opacity keeps all 18 FAQ answers in the DOM for SEO */}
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
                    <div className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
