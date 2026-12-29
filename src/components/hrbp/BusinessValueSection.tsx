import React from "react";
import { Check, ArrowRight, FileText, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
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
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 04 · Business Value and HRBP Deliverables"
          id="business-value-h2"
          title="How HR Business Partnering Supports Business Performance"
          subtitle="Turning People Insights into Practical Business Actions"
          description="The value of HR Business Partnering is not limited to completing HR activities. It comes from helping management understand workforce challenges, make informed decisions and take appropriate action."
        />

        {/* Value Pillars */}
        <div className="mt-8">
          <p className="text-sm font-medium text-slate-700 sm:text-base">
            Through our HRBP engagements, businesses can work towards:
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_VALUE_PILLARS.map((pillar, index) => (
              <Card
                key={pillar.title}
                className="p-5 bg-[#F8FAFC] border-slate-200/90 hover:bg-white hover:border-[#0066FF]/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0066FF]/10 text-xs font-bold text-[#0066FF]">
                    0{index + 1}
                  </span>
                  <Sparkles
                    className="h-4 w-4 text-[#0AB5FF]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3.5 text-base font-bold text-[#0B1220]">
                  {pillar.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Key HRBP Deliverables */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Card className="border-[#0066FF]/20 bg-gradient-to-br from-[#F4F8FF] to-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-[#0B1220]">
                  Key HRBP Deliverables
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Depending on the agreed scope, our HR Business Partnering
                engagements may include:
              </p>

              <ul className="mt-5 space-y-2.5">
                {KEY_DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0066FF]/10 text-[#0066FF]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                The specific deliverables, review frequency and reporting
                arrangements are defined at the beginning of the engagement.
              </p>
            </Card>
          </div>

          {/* Business Situations We Help Address */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
              Business Situations We Help Address
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Our HR Business Partners work with organisations facing different
              people and organisational challenges.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#EEF5FF]">
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B1220] sm:text-sm"
                      >
                        Business situation
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0066FF] sm:text-sm"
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
                        <td className="px-5 py-3.5 text-sm font-semibold text-[#0B1220] align-top sm:w-[38%]">
                          {row.situation}
                        </td>
                        <td className="px-5 py-3.5 text-sm leading-relaxed text-slate-600 align-top">
                          {row.support}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs sm:text-sm text-slate-600">
              <span>
                <strong className="font-semibold text-[#0B1220]">
                  Case Studies – HR Challenges We Help Address:
                </strong>{" "}
                Case studies are added to end of this page.
              </span>
              <a
                href="#case-studies"
                className="inline-flex items-center gap-1 font-semibold text-[#0066FF] hover:underline"
              >
                View Case Studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
