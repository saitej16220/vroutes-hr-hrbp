"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  GOVERNANCE_ITEMS,
  PRE_RECOMMENDATION_REVIEW,
  PROCESS_STEPS,
  WORKING_QUADRANTS,
} from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function ProcessStepsSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [lineActive, setLineActive] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setLineActive(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLineActive(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-h2"
      className="bg-white py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="How It Works"
              id="how-it-works-h2"
              title="A Structured Approach to HR Business Partnering"
              subtitle="Understanding Your Business Before Recommending HR Interventions"
              description="Our HR Business Partnering engagement begins with understanding the organisation, its business priorities and its existing people practices. This helps ensure that our recommendations are relevant to the organisation rather than based on standard HR templates."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Start Step 1
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* 5-Step Numbered Timeline with connecting progress line */}
        <div ref={timelineRef} className="relative mt-8">
          {/* Desktop horizontal connecting track & animated fill */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-9 left-8 right-8 h-0.5 bg-slate-200 overflow-hidden rounded-full"
          >
            <div
              data-active={lineActive ? "true" : "false"}
              className="process-line-fill h-full w-full bg-gradient-to-r from-[#0066FF] via-[#0AB5FF] to-[#38E1FF]"
            />
          </div>

          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80} className="flex">
                <Card className="group card-lift flex flex-col p-5 bg-[#F8FAFC] border-slate-200/90 hover:bg-white w-full">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "card-badge-scale relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold text-white transition-colors duration-500",
                        lineActive ? "bg-[#0066FF]" : "bg-slate-400"
                      )}
                      style={
                        lineActive
                          ? { transitionDelay: `${idx * 120}ms` }
                          : undefined
                      }
                    >
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 rounded-full transition-all duration-500",
                        lineActive
                          ? "bg-[#0AB5FF] scale-100 opacity-100"
                          : "bg-slate-300 scale-75 opacity-50"
                      )}
                      style={
                        lineActive
                          ? { transitionDelay: `${idx * 120 + 100}ms` }
                          : undefined
                      }
                    />
                  </div>
                  <p className="mt-3.5 text-sm font-bold leading-snug text-[#0B1220]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Governance, Working Cadence & Pre-Recommendation Review in Accordions */}
        <div className="mt-6 space-y-3">
          <Expander
            label="What Working With an HR Business Partner Looks Like (4 engagement pillars)"
            openLabel="Hide working cadence"
          >
            <div className="rounded-2xl border border-slate-200 bg-[#F4F8FF] p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
                What Working With an HR Business Partner Looks Like
              </h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                An HR Business Partner&apos;s work involves regular interaction
                with leadership, managers, employees and the internal HR
                function. Depending on the agreed scope, the engagement may
                include:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {WORKING_QUADRANTS.map((quadrant) => (
                  <Card key={quadrant.title} className="card-lift p-4 bg-white">
                    <p className="text-sm font-bold text-[#0B1220]">
                      {quadrant.title}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {quadrant.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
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
                ))}
              </div>
            </div>
          </Expander>

          <Expander
            label="Management Reviews, HRBP Governance & Pre-Recommendation Review"
            openLabel="Hide governance & review details"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Card className="p-5 bg-[#F8FAFC]">
                <h3 className="text-base font-bold text-[#0B1220]">
                  Management Reviews and HRBP Governance
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Regular communication is important for an effective HRBP
                  engagement. Depending on the agreed arrangement, this may
                  include:
                </p>
                <ul className="mt-3 space-y-2">
                  {GOVERNANCE_ITEMS.map((item) => (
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

              <Card className="p-5 bg-[#F8FAFC]">
                <h3 className="text-base font-bold text-[#0B1220]">
                  What We Review Before Recommending an HRBP Solution
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Before recommending an HR Business Partnering arrangement, we
                  look at the organisation&apos;s existing business and
                  workforce environment. Our assessment may cover:
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PRE_RECOMMENDATION_REVIEW.map((item) => (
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
                <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                  Based on this understanding, we recommend the appropriate HRBP
                  scope, engagement model and areas of priority.
                </p>
              </Card>
            </div>
          </Expander>
        </div>
      </div>
    </section>
  );
}
