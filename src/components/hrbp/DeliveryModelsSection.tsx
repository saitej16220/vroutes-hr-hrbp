"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  DELIVERY_MODELS,
  ENGAGEMENT_ARRANGEMENTS,
} from "@/data/hrbp-content";

const ALL_FOUR_MODELS = [
  ...DELIVERY_MODELS.map((m, idx) => ({
    number: `0${idx + 1}`,
    title: m.title,
    tag: m.tag,
    description: m.description,
  })),
  {
    number: "04",
    title: "White-label HR Business Partnering",
    tag: "Your Brand",
    description:
      "Where required, our HR professionals can work as an extension of the client's internal HR team under the client's brand, using agreed communication channels and company email arrangements.",
  },
];

const ENGAGEMENT_CHIPS = [
  "Hourly",
  "Weekly",
  "Monthly",
  "Project",
  "Dedicated",
];

export function DeliveryModelsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lineActive, setLineActive] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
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
      id="delivery-models"
      aria-labelledby="delivery-models-h2"
      className="bg-[#081120] py-16 sm:py-22 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Delivery & Engagement Models"
              id="delivery-models-h2"
              tone="dark"
              title="Flexible HR Business Partnering Support"
              description="Organisations have different requirements depending on their size, workforce, internal HR capabilities and management structure. We offer flexible HRBP arrangements based on the level of support required."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#38E1FF] hover:underline shrink-0"
            >
              Choose a model
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* 01-04 Numbered blue circles connected by horizontal line */}
        <div ref={trackRef} className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-[calc(25%-24px)] h-px bg-white/15 overflow-hidden"
          >
            <div
              data-active={lineActive ? "true" : "false"}
              className="process-line-fill h-full w-full bg-gradient-to-r from-[#0066FF] via-[#0AB5FF] to-[#38E1FF]"
            />
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_FOUR_MODELS.map((model, idx) => (
              <Reveal key={model.title} delayMs={idx * 80}>
                <div className="group flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="card-badge-scale relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0066FF] text-sm font-bold text-white ring-4 ring-[#081120] shadow-[0_0_24px_rgba(0,102,255,0.45)]">
                      {model.number}
                    </span>
                    <span className="rounded-full border border-[#38E1FF]/25 bg-[#38E1FF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#38E1FF]">
                      {model.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white sm:text-lg">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9DB2CE]">
                    {model.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Engagement Chips + Full Engagement Arrangements in Expander */}
        <Reveal delayMs={120}>
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  Engagement Based on Business Requirements
                </h3>
                <p className="mt-0.5 text-xs text-[#9DB2CE] sm:text-sm">
                  The engagement model, availability, responsibilities and
                  deliverables are agreed based on the organisation&apos;s
                  requirements.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {ENGAGEMENT_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-[#38E1FF]/30 bg-[#0066FF]/20 px-3 py-1 text-xs font-semibold text-[#38E1FF]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <Expander
              label="View all 6 engagement arrangements"
              openLabel="Hide engagement details"
              className="mt-5"
            >
              <div className="border-t border-white/10 pt-4">
                <p className="text-xs text-[#9DB2CE] sm:text-sm">
                  HRBP support can be structured through different engagement
                  arrangements, depending on the organisation&apos;s
                  requirements:
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {ENGAGEMENT_ARRANGEMENTS.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-white/10 bg-[#0E1A2E] px-3.5 py-2.5 text-xs text-slate-200 sm:text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Expander>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
