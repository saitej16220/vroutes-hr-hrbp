import React from "react";
import {
  Award,
  Briefcase,
  CheckSquare,
  IndianRupee,
  Layers,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { WHY_VROUTES_DIFFERENTIATORS } from "@/data/hrbp-content";

const DIFF_ICONS = [
  Award,
  Briefcase,
  Users,
  SlidersHorizontal,
  Layers,
  CheckSquare,
  IndianRupee,
];

export function WhyVroutesSection() {
  return (
    <section
      id="why-vroutes"
      aria-labelledby="why-vroutes-h2"
      className="bg-[#F4F8FF] py-14 sm:py-18 lg:py-22 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 09 · Why Work With Vroutes HR?"
          id="why-vroutes-h2"
          title="HR Business Partnering Grounded in Business Understanding"
          subtitle="Practical HR Expertise, Leadership Support and Consistent Execution"
          description="Effective HR Business Partnering requires an understanding of both people and business operations. At Vroutes HR, we bring together practical HR experience, structured processes and ongoing engagement with management teams."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_VROUTES_DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFF_ICONS[idx % DIFF_ICONS.length];
            const isLast = idx === WHY_VROUTES_DIFFERENTIATORS.length - 1;
            return (
              <Card
                key={item.title}
                className={`p-6 bg-white hover:border-[#0066FF]/35 transition-colors ${
                  isLast ? "sm:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:gap-6 border-[#0066FF]/25 bg-gradient-to-r from-white to-[#EEF5FF]/70" : ""
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066FF]/10 text-[#0066FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className={isLast ? "mt-4 lg:mt-0" : "mt-4"}>
                  <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
