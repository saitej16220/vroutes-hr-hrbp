import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  BUSINESS_SITUATIONS_TABLE,
  BUSINESS_VALUE_PILLARS,
  KEY_DELIVERABLES,
} from "@/data/hrbp-content";

export function BusinessValueSection() {
  return (
    <section
      id="business-value"
      aria-labelledby="business-value-h2"
      className="bg-[#F4F8FF] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Business Value & Deliverables"
              id="business-value-h2"
              title="How HR Business Partnering Supports Business Performance"
              subtitle="Turning People Insights into Practical Business Actions"
              description="The value of HR Business Partnering is not limited to completing HR activities. It comes from helping management understand workforce challenges, make informed decisions and take appropriate action."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Request deliverables sample
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* 7 Numbered Outcome Cards */}
        <p className="mt-6 text-xs font-medium text-slate-600 sm:text-sm">
          Through our HRBP engagements, businesses can work towards:
        </p>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_VALUE_PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar.title}
              delayMs={(index % 4) * 80}
              className="flex"
            >
              <Card className="group card-lift p-5 bg-white border-slate-200/90 w-full">
                <span className="card-badge-scale inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0066FF]/10 text-xs font-bold text-[#0066FF]">
                  0{index + 1}
                </span>
                <p className="mt-3 text-sm font-bold text-[#0B1220] sm:text-base">
                  {pillar.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {pillar.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Key HRBP Deliverables in Expander */}
        <Expander
          label="View all 11 Key HRBP Deliverables"
          openLabel="Hide Key HRBP Deliverables"
          className="mt-6"
        >
          <Card className="p-5 sm:p-6 bg-white border-[#0066FF]/20">
            <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
              Key HRBP Deliverables
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Depending on the agreed scope, our HR Business Partnering
              engagements may include:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {KEY_DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0066FF]/10 text-[#0066FF]">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:text-sm">
              The specific deliverables, review frequency and reporting
              arrangements are defined at the beginning of the engagement.
            </p>
          </Card>
        </Expander>

        {/* Compact Business Situations Table (scrollable on mobile) */}
        <Reveal className="mt-10">
          <h3 className="text-lg font-bold text-[#0B1220] sm:text-xl">
            Business Situations We Help Address
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Our HR Business Partners work with organisations facing different
            people and organisational challenges.
          </p>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#0B1220] text-white">
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                    >
                      Business situation
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#38E1FF]"
                    >
                      How Vroutes HR can support
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BUSINESS_SITUATIONS_TABLE.map((row) => (
                    <tr
                      key={row.situation}
                      className="transition-colors hover:bg-[#F8FAFC]"
                    >
                      <td className="px-4 py-3 text-xs font-semibold text-[#0B1220] align-top sm:w-[36%] sm:text-sm">
                        {row.situation}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 align-top sm:text-sm">
                        {row.support}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
