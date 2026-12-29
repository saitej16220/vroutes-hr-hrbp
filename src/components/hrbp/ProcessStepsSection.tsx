import React from "react";
import {
  CheckCircle2,
  ClipboardList,
  Compass,
  Handshake,
  LineChart,
  SearchCheck,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  GOVERNANCE_ITEMS,
  PRE_RECOMMENDATION_REVIEW,
  PROCESS_STEPS,
  WORKING_QUADRANTS,
} from "@/data/hrbp-content";

const QUADRANT_ICONS = [Compass, Users, Handshake, LineChart];

export function ProcessStepsSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-h2"
      className="bg-[#F4F8FF] py-14 sm:py-18 lg:py-22 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 05 · How Our HRBP Engagement Works"
          id="how-it-works-h2"
          title="A Structured Approach to HR Business Partnering"
          subtitle="Understanding Your Business Before Recommending HR Interventions"
          description="Our HR Business Partnering engagement begins with understanding the organisation, its business priorities and its existing people practices. This helps ensure that our recommendations are relevant to the organisation rather than based on standard HR templates."
        />

        {/* 5-Step Process Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => (
            <Card
              key={item.step}
              className="relative flex flex-col p-5 bg-white hover:border-[#0066FF]/35 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0066FF] text-xs font-bold text-white shadow-xs">
                  0{idx + 1}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline-block text-xs font-semibold text-[#0AB5FF]"
                  >
                    →
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm font-bold leading-snug text-[#0B1220]">
                {item.title}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        {/* What Working With an HR Business Partner Looks Like */}
        <div className="mt-14">
          <div className="max-w-3xl">
            <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
              What Working With an HR Business Partner Looks Like
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              An HR Business Partner&apos;s work involves regular interaction
              with leadership, managers, employees and the internal HR function.
              Depending on the agreed scope, the engagement may include:
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_QUADRANTS.map((quadrant, idx) => {
              const Icon = QUADRANT_ICONS[idx % QUADRANT_ICONS.length];
              return (
                <Card key={quadrant.title} className="p-6 bg-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-bold text-[#0B1220]">
                    {quadrant.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {quadrant.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0AB5FF]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Governance & Pre-Recommendation Review */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="p-6 sm:p-8 bg-white lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066FF]/10 text-[#0066FF]">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[#0B1220] sm:text-xl">
                Management Reviews and HRBP Governance
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Regular communication is important for an effective HRBP
              engagement. Depending on the agreed arrangement, this may include:
            </p>
            <ul className="mt-4 space-y-2.5">
              {GOVERNANCE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 sm:p-8 bg-white lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0AB5FF]/15 text-[#0066FF]">
                <SearchCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[#0B1220] sm:text-xl">
                What We Review Before Recommending an HRBP Solution
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Before recommending an HR Business Partnering arrangement, we
              look at the organisation&apos;s existing business and workforce
              environment. Our assessment may cover:
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PRE_RECOMMENDATION_REVIEW.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-700">
              Based on this understanding, we recommend the appropriate HRBP
              scope, engagement model and areas of priority.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
