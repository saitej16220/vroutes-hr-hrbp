import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { HRBP_WHEN_NEEDED } from "@/data/hrbp-content";

const PROBLEM_FIX_TRIO = [
  {
    number: "01",
    problem: HRBP_WHEN_NEEDED[0].title,
    fix: HRBP_WHEN_NEEDED[0].description,
    tag: "Structure & Roles",
  },
  {
    number: "02",
    problem: HRBP_WHEN_NEEDED[1].title,
    fix: HRBP_WHEN_NEEDED[1].description,
    tag: "Manager Capability",
  },
  {
    number: "03",
    problem: HRBP_WHEN_NEEDED[2].title,
    fix: HRBP_WHEN_NEEDED[2].description,
    tag: "Workforce Visibility",
  },
];

export function ProblemStripSection() {
  const remainingTriggers = HRBP_WHEN_NEEDED.slice(3);

  return (
    <section
      id="problem-strip"
      aria-labelledby="problem-strip-h2"
      className="bg-white py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="When Does Your Business Need an HR Business Partner?"
              id="problem-strip-h2"
              title="Growing businesses lose clarity in three places."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Discuss Your HR Requirements
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* 3 Numbered Problem -> Fix Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROBLEM_FIX_TRIO.map((item, idx) => (
            <Reveal key={item.number} delayMs={idx * 80} className="flex">
              <Card className="group card-lift flex flex-col justify-between p-6 bg-[#F8FAFC] border-slate-200/90 hover:bg-white w-full">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="card-badge-scale inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0066FF] text-xs font-bold text-white">
                      {item.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-snug text-[#0B1220]">
                    {item.problem}
                  </h3>
                </div>
                <p className="mt-3 border-t border-slate-200/80 pt-3 text-sm leading-relaxed text-slate-600">
                  {item.fix}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Remaining 3 triggers + intro copy preserved in DOM inside Expander */}
        <Expander
          label="See all 6 situations where businesses need an HRBP"
          openLabel="Hide additional situations"
          className="mt-6"
        >
          <div className="rounded-2xl border border-slate-200/80 bg-[#F4F8FF] p-5 sm:p-6">
            <div className="max-w-3xl space-y-2 text-sm leading-relaxed text-slate-600">
              <p>
                As an organisation grows, people-related challenges become more
                complex. Business leaders may find themselves spending
                considerable time addressing employee concerns, performance
                issues, workforce requirements and management challenges.
              </p>
              <p>
                An HR Business Partner can help bring structure, clarity and
                experienced HR guidance to these situations.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {remainingTriggers.map((item, idx) => (
                <Card key={item.title} className="group card-lift p-5 bg-white">
                  <span className="card-badge-scale inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF5FF] text-xs font-bold text-[#0066FF]">
                    0{idx + 4}
                  </span>
                  <p className="mt-3 text-sm font-bold leading-snug text-[#0B1220]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Expander>
      </div>
    </section>
  );
}
