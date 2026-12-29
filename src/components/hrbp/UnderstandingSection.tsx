import React from "react";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Compass,
  GitBranch,
  Layers,
  ShieldAlert,
  UserCog,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { HRBP_WHEN_NEEDED } from "@/data/hrbp-content";

const SITUATION_ICONS = [
  GitBranch,
  UserCog,
  Compass,
  ShieldAlert,
  Layers,
  Users,
];

export function UnderstandingSection() {
  return (
    <section
      id="understanding-hrbp"
      aria-labelledby="understanding-h2"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: What Does an HR Business Partner Do? */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Section 02 · Understanding HR Business Partnering"
              id="understanding-h2"
              title="What Does an HR Business Partner Do?"
              subtitle="Bringing Business Understanding into People Management"
            />

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                An HR Business Partner works closely with business leaders and
                managers to ensure that people-related decisions support
                organisational goals. The role goes beyond handling employee
                queries or coordinating HR processes. It involves understanding
                how the business operates, identifying workforce requirements,
                addressing organisational challenges and helping managers build
                effective teams.
              </p>
              <p>
                An HRBP provides guidance on matters such as workforce planning,
                performance, leadership effectiveness, employee relations,
                talent development and organisational changes. They also help
                management understand the people implications of business
                decisions and put appropriate actions in place.
              </p>
              <p>
                At Vroutes HR, our HR Business Partnering services combine
                business understanding, practical HR expertise and ongoing
                support to help organisations manage their workforce more
                effectively.
              </p>
            </div>
          </div>

          {/* Visual: Business Priorities -> People Strategy -> Organisational Outcomes */}
          <div className="lg:col-span-5">
            <Card className="border-[#0066FF]/15 bg-gradient-to-b from-[#F4F8FF] to-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                How HRBP Connects the Organisation
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066FF] text-white">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1220]">
                        Business Priorities
                      </p>
                      <p className="text-xs text-slate-500">
                        Operating goals, growth plans &amp; business decisions
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF5FF] text-[#0066FF]">
                    <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                  </div>
                </div>

                <div className="rounded-xl border border-[#0AB5FF]/35 bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0AB5FF] text-white">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1220]">
                        People Strategy &amp; HRBP Advisory
                      </p>
                      <p className="text-xs text-slate-500">
                        Workforce planning, performance, leadership &amp; talent
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF5FF] text-[#0066FF]">
                    <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-[#38E1FF]">
                      <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1220]">
                        Organisational Outcomes
                      </p>
                      <p className="text-xs text-slate-500">
                        Role clarity, manager effectiveness &amp; workforce
                        stability
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Part 2: HR Operations vs HR Business Partnering */}
        <div className="mt-14 rounded-[20px] border border-slate-200/80 bg-[#F4F8FF] p-6 sm:p-8 lg:p-10">
          <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
            HR Operations and HR Business Partnering – Understanding the
            Difference
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="p-6 border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Operational Execution
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  Process &amp; Administration
                </span>
              </div>
              <p className="mt-3 text-base font-semibold text-[#0B1220]">
                HR Operations
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                HR Operations focuses on the consistent execution of HR
                activities such as onboarding, attendance, leave, documentation,
                payroll coordination and employee administration.
              </p>
            </Card>

            <Card className="p-6 border-[#0066FF]/30 bg-white ring-1 ring-[#0066FF]/10">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                  Strategic Alignment
                </span>
                <span className="rounded-full bg-[#EEF5FF] px-3 py-1 text-xs font-medium text-[#0066FF]">
                  Leadership &amp; Effectiveness
                </span>
              </div>
              <p className="mt-3 text-base font-semibold text-[#0B1220]">
                HR Business Partnering
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                HR Business Partnering focuses on connecting people and
                organisational matters with business priorities. It works with
                leadership and managers on workforce requirements, performance,
                talent, employee relations and organisational effectiveness.
              </p>
            </Card>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            Both functions complement each other. HR Operations helps keep HR
            processes running, while HR Business Partnering helps ensure that
            people practices support the direction and needs of the business.
            Organisations that need ongoing administrative and employee lifecycle
            support can also explore our{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              HR Operations Outsourcing
            </a>{" "}
            services.
          </p>
        </div>

        {/* Part 3: When Does Your Business Need an HR Business Partner? */}
        <div className="mt-14">
          <div className="max-w-3xl">
            <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
              When Does Your Business Need an HR Business Partner?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              As an organisation grows, people-related challenges become more
              complex. Business leaders may find themselves spending
              considerable time addressing employee concerns, performance issues,
              workforce requirements and management challenges.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              An HR Business Partner can help bring structure, clarity and
              experienced HR guidance to these situations.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HRBP_WHEN_NEEDED.map((item, idx) => {
              const Icon = SITUATION_ICONS[idx % SITUATION_ICONS.length];
              return (
                <Card
                  key={item.title}
                  className="p-6 hover:border-[#0066FF]/30 hover:shadow-[0_12px_30px_-10px_rgba(0,102,255,0.12)] transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-semibold leading-snug text-[#0B1220]">
                    {item.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
