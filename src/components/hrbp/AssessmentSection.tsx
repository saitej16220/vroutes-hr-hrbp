import React from "react";
import { ArrowRight, CheckCircle2, ClipboardCheck, Compass } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] border border-[#0066FF]/20 bg-gradient-to-br from-[#F4F8FF] via-white to-[#EEF5FF] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_-15px_rgba(0,102,255,0.12)]">
          <div className="max-w-3xl">
            <Badge variant="brand" className="mb-3">
              Section 10 · HRBP Assessment and Consulting
            </Badge>
            <h2
              id="hr-assessment-h2"
              className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl lg:text-[34px] lg:leading-tight"
            >
              Not Sure What Kind of HRBP Support Your Business Needs?
            </h2>
            <h3 className="mt-3 text-base font-semibold text-[#0066FF] sm:text-lg lg:text-xl">
              Start With an HR and Organisation Effectiveness Assessment
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Before committing to an ongoing HR Business Partnering
                arrangement, businesses may benefit from understanding their
                existing people practices, organisational structure and
                workforce challenges.
              </p>
              <p>
                Vroutes HR can undertake an HR and Organisation Effectiveness
                Assessment to review the current situation and identify areas
                requiring attention.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="p-6 bg-white border-slate-200/90">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-bold text-[#0B1220]">
                  Assessment Coverage
                </p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {ASSESSMENT_COVERAGE.map((item) => (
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

            <Card className="p-6 bg-white border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-bold text-[#0B1220]">
                    Assessment Deliverables
                  </p>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Based on the agreed assessment scope, the organisation may
                  receive:
                </p>
                <ul className="mt-4 space-y-2.5">
                  {ASSESSMENT_DELIVERABLES.map((item) => (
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
              </div>

              <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                The assessment scope, timelines and commercials are agreed
                separately based on the organisation&apos;s size and
                requirements.
              </p>
            </Card>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0066FF]/15 pt-6">
            <p className="text-sm font-medium text-slate-700">
              Start with clarity on your people practices and a 90-day HR
              improvement roadmap.
            </p>
            <a
              href="#enquiry-form"
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" })
              )}
            >
              Request an HR Assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
