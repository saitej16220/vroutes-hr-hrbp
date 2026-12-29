import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { ServiceCardAccordion } from "@/components/hrbp/ServiceCardAccordion";
import {
  ADDITIONAL_ADVISORY_AREAS,
  HRBP_SERVICE_AREAS,
} from "@/data/hrbp-content";

export function ServicesScopeSection() {
  return (
    <section
      id="services-scope"
      aria-labelledby="services-scope-h2"
      className="bg-[#F4F8FF] py-14 sm:py-20 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What We Support"
              id="services-scope-h2"
              title="Our HR Business Partnering Services"
              subtitle="Practical HR Support Across Business, Workforce and People Matters"
              description="The scope of HR Business Partnering depends on the organisation's structure, workforce and business priorities. Our support can cover the following areas:"
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Discuss scope
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-10">
          <ServiceCardAccordion areas={HRBP_SERVICE_AREAS} />
        </div>

        {/* Additional Advisory Areas inside concise Expander */}
        <Expander
          label="View 6 additional advisory areas (Compensation, Budgets, Health & Due Diligence)"
          openLabel="Hide additional advisory areas"
          className="mt-8"
        >
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
            <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
              Additional Advisory Areas
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Depending on the organisation&apos;s requirements and agreed scope,
              HRBP engagements can also include:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_ADVISORY_AREAS.map((item, idx) => (
                <Card key={item.title} className="group card-lift p-5 bg-[#F8FAFC] hover:bg-white">
                  <span className="card-badge-scale inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF5FF] text-[11px] font-bold text-[#0066FF]">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 text-sm font-bold text-[#0B1220]">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Expander>
      </div>
    </section>
  );
}
