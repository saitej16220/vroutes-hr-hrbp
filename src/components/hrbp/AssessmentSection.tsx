import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
      className="bg-[#F4F8FF] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[20px] border border-[#0066FF]/20 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EEF5FF] p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_-15px_rgba(0,102,255,0.12)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <Badge variant="brand" className="mb-3">
                  HRBP Assessment &amp; Consulting
                </Badge>
                <h2
                  id="hr-assessment-h2"
                  className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl"
                >
                  Not Sure What Kind of HRBP Support Your Business Needs?
                </h2>
                <h3 className="mt-2 text-base font-semibold text-[#0066FF] sm:text-lg">
                  Start With an HR and Organisation Effectiveness Assessment
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full sm:w-auto justify-center"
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
              className="mt-6"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card className="p-5 bg-white">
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

                <Card className="p-5 bg-white flex flex-col justify-between">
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
