import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";

export function UnderstandingSection() {
  return (
    <section
      id="understanding-hrbp"
      aria-labelledby="understanding-h2"
      className="bg-[#F4F8FF] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Short Intro + Expander with full copy */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="What HRBP Does"
              id="understanding-h2"
              title="What Does an HR Business Partner Do?"
              subtitle="Bringing Business Understanding into People Management"
              description="An HR Business Partner works closely with business leaders and managers to ensure that people-related decisions support organisational goals."
            />

            <Expander
              label="Read full role explanation"
              openLabel="Hide role explanation"
              className="mt-5"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  The role goes beyond handling employee queries or coordinating
                  HR processes. It involves understanding how the business
                  operates, identifying workforce requirements, addressing
                  organisational challenges and helping managers build effective
                  teams.
                </p>
                <p>
                  An HRBP provides guidance on matters such as workforce
                  planning, performance, leadership effectiveness, employee
                  relations, talent development and organisational changes. They
                  also help management understand the people implications of
                  business decisions and put appropriate actions in place.
                </p>
                <p>
                  At Vroutes HR, our HR Business Partnering services combine
                  business understanding, practical HR expertise and ongoing
                  support to help organisations manage their workforce more
                  effectively.
                </p>
              </div>
            </Expander>

            <div className="mt-6">
              <a
                href="#services-scope"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline"
              >
                Explore our 8 HRBP service areas
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Right Column: HR Operations vs HR Business Partnering Comparison Cards */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
                HR Operations and HR Business Partnering – Understanding the
                Difference
              </h3>
            </Reveal>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Reveal delayMs={80} className="flex">
                <Card className="card-lift p-5 bg-white border-slate-200 w-full">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    Process &amp; Execution
                  </span>
                  <p className="mt-3 text-base font-bold text-[#0B1220]">
                    HR Operations
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    HR Operations focuses on the consistent execution of HR
                    activities such as onboarding, attendance, leave,
                    documentation, payroll coordination and employee
                    administration.
                  </p>
                </Card>
              </Reveal>

              <Reveal delayMs={160} className="flex">
                <Card className="card-lift p-5 bg-white border-[#0066FF]/35 ring-1 ring-[#0066FF]/10 w-full">
                  <span className="inline-block rounded-full bg-[#EEF5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0066FF]">
                    Business Alignment
                  </span>
                  <p className="mt-3 text-base font-bold text-[#0B1220]">
                    HR Business Partnering
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    HR Business Partnering focuses on connecting people and
                    organisational matters with business priorities. It works
                    with leadership and managers on workforce requirements,
                    performance, talent, employee relations and organisational
                    effectiveness.
                  </p>
                </Card>
              </Reveal>
            </div>

            <Expander
              label="How both functions work together"
              openLabel="Hide details"
              className="mt-4"
            >
              <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-600">
                Both functions complement each other. HR Operations helps keep
                HR processes running, while HR Business Partnering helps ensure
                that people practices support the direction and needs of the
                business. Organisations that need ongoing administrative and
                employee lifecycle support can also explore our{" "}
                <a
                  href="#"
                  className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
                >
                  HR Operations Outsourcing
                </a>{" "}
                services.
              </p>
            </Expander>
          </div>
        </div>
      </div>
    </section>
  );
}
