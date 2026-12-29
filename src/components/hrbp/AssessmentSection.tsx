import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import {
  ASSESSMENT_COVERAGE,
  ASSESSMENT_DELIVERABLES,
} from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function AssessmentSection() {
  return (
    <section
      id="hr-assessment"
      aria-labelledby="hr-assessment-h2"
      className="bg-[#F4F8FF] py-14 sm:py-18 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Dark navy rounded CTA band container */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#081120] p-7 sm:p-10 lg:p-12 text-white shadow-[0_24px_60px_-20px_rgba(8,17,32,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#0066FF]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-[#38E1FF]/15 blur-3xl"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38E1FF]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-6 rounded-full bg-[#38E1FF]"
                  />
                  <span>HRBP Assessment &amp; Consulting</span>
                </p>
                <h2
                  id="hr-assessment-h2"
                  className="text-2xl font-bold font-serif tracking-normal text-white sm:text-3xl lg:text-[34px] lg:leading-tight"
                >
                  Not Sure What Kind of HRBP Support Your Business Needs?
                </h2>
                <h3 className="mt-2.5 text-base font-semibold text-[#38E1FF] sm:text-lg">
                  Start With an HR and Organisation Effectiveness Assessment
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Before committing to an ongoing HR Business Partnering
                  arrangement, businesses may benefit from understanding their
                  existing people practices, organisational structure and
                  workforce challenges. Vroutes HR can undertake an HR and
                  Organisation Effectiveness Assessment to review the current
                  situation and identify areas requiring attention.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href="#enquiry-form"
                  className={cn(
                    buttonVariants({ variant: "white", size: "lg" }),
                    "w-full sm:w-auto justify-center rounded-full px-7 text-[#0B1220]"
                  )}
                >
                  Request an HR Assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <Expander
              label="View Assessment Coverage (8 areas) & Deliverables (6 outputs)"
              openLabel="Hide Assessment Details"
              className="relative mt-7"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card className="p-5 bg-white text-[#0B1220]">
                  <p className="text-sm font-bold text-[#0B1220] sm:text-base">
                    Assessment Coverage
                  </p>
                  <ul className="mt-3 space-y-2">
                    {ASSESSMENT_COVERAGE.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-5 bg-white text-[#0B1220] flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#0B1220] sm:text-base">
                      Assessment Deliverables
                    </p>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      Based on the agreed assessment scope, the organisation may
                      receive:
                    </p>
                    <ul className="mt-3 space-y-2">
                      {ASSESSMENT_DELIVERABLES.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    The assessment scope, timelines and commercials are agreed
                    separately based on the organisation&apos;s size and
                    requirements.
                  </p>
                </Card>
              </div>
            </Expander>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
