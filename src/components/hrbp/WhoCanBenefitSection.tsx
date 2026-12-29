import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { WHO_CAN_BENEFIT } from "@/data/hrbp-content";

export function WhoCanBenefitSection() {
  return (
    <section
      id="who-can-benefit"
      aria-labelledby="who-can-benefit-h2"
      className="bg-white py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Who Can Benefit"
              id="who-can-benefit-h2"
              title="HR Business Partnering for Growing and Established Organisations"
              description="HRBP support is relevant to organisations that need stronger alignment between business priorities, workforce requirements and people management."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Check fit for your team
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHO_CAN_BENEFIT.map((item, idx) => (
            <Reveal
              key={item.title}
              delayMs={(idx % 3) * 80}
              className="flex"
            >
              <Card className="group card-lift p-5 bg-[#F8FAFC] hover:bg-white w-full">
                <span className="card-badge-scale inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0066FF]/10 text-xs font-bold text-[#0066FF]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
