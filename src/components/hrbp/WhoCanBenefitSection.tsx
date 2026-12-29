import React from "react";
import {
  Building2,
  GitMerge,
  Globe2,
  Rocket,
  UsersRound,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { WHO_CAN_BENEFIT } from "@/data/hrbp-content";

const AUDIENCE_ICONS = [
  Rocket,
  Building2,
  UsersRound,
  Globe2,
  GitMerge,
];

export function WhoCanBenefitSection() {
  return (
    <section
      id="who-can-benefit"
      aria-labelledby="who-can-benefit-h2"
      className="bg-[#F4F8FF] py-14 sm:py-18 lg:py-22 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 07 · Who Can Benefit From HRBP Services?"
          id="who-can-benefit-h2"
          title="HR Business Partnering for Growing and Established Organisations"
          description="HRBP support is relevant to organisations that need stronger alignment between business priorities, workforce requirements and people management."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHO_CAN_BENEFIT.map((item, idx) => {
            const Icon = AUDIENCE_ICONS[idx % AUDIENCE_ICONS.length];
            return (
              <Card
                key={item.title}
                className="p-6 bg-white hover:border-[#0066FF]/35 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
