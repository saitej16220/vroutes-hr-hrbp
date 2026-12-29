import React from "react";
import { Layers } from "lucide-react";
import { Card } from "@/components/ui/card";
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
      className="bg-[#F4F8FF] py-14 sm:py-18 lg:py-22 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 03 · What We Support Through HR Business Partnering"
          id="services-scope-h2"
          title="Our HR Business Partnering Services"
          subtitle="Practical HR Support Across Business, Workforce and People Matters"
          description="The scope of HR Business Partnering depends on the organisation's structure, workforce and business priorities. Our support can cover the following areas:"
        />

        <div className="mt-10">
          <ServiceCardAccordion areas={HRBP_SERVICE_AREAS} />
        </div>

        {/* Additional Advisory Areas */}
        <div className="mt-14">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0066FF] shadow-xs border border-slate-200">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
                Additional Advisory Areas
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">
                Depending on the organisation&apos;s requirements and agreed
                scope, HRBP engagements can also include:
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_ADVISORY_AREAS.map((item) => (
              <Card
                key={item.title}
                className="p-6 bg-white hover:border-[#0AB5FF]/50 transition-colors"
              >
                <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#0066FF] to-[#38E1FF]" />
                <p className="mt-4 text-base font-bold text-[#0B1220]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
