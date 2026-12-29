import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { WHY_VROUTES_DIFFERENTIATORS } from "@/data/hrbp-content";

export function WhyVroutesSection() {
  return (
    <section
      id="why-vroutes"
      aria-labelledby="why-vroutes-h2"
      className="bg-white py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Why Vroutes HR"
              id="why-vroutes-h2"
              title="HR Business Partnering Grounded in Business Understanding"
              subtitle="Practical HR Expertise, Leadership Support and Consistent Execution"
              description="Effective HR Business Partnering requires an understanding of both people and business operations. At Vroutes HR, we bring together practical HR experience, structured processes and ongoing engagement with management teams."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Work with us
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_VROUTES_DIFFERENTIATORS.map((item, idx) => {
            const isLast = idx === WHY_VROUTES_DIFFERENTIATORS.length - 1;
            return (
              <Reveal
                key={item.title}
                delayMs={(idx % 3) * 80}
                className={
                  isLast ? "sm:col-span-2 lg:col-span-3 flex" : "flex"
                }
              >
                <Card
                  className={`group card-lift p-5 bg-[#F8FAFC] hover:bg-white w-full ${
                    isLast
                      ? "lg:flex lg:items-center lg:gap-5 border-[#0066FF]/25 bg-gradient-to-r from-[#F4F8FF] to-[#EEF5FF]"
                      : ""
                  }`}
                >
                  <span className="card-badge-scale inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0066FF] text-xs font-bold text-white">
                    0{idx + 1}
                  </span>
                  <div className={isLast ? "mt-3 lg:mt-0" : "mt-3"}>
                    <h3 className="text-sm font-bold text-[#0B1220] sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
