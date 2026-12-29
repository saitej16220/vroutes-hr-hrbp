import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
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
  return (
    <section
      id="delivery-models"
      aria-labelledby="delivery-models-h2"
      className="bg-[#F4F8FF] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Delivery & Engagement Models"
              id="delivery-models-h2"
              title="Flexible HR Business Partnering Support"
              description="Organisations have different requirements depending on their size, workforce, internal HR capabilities and management structure. We offer flexible HRBP arrangements based on the level of support required."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Choose a model
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* 4 Model Cards: Virtual / Hybrid / On-site / White-label */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_FOUR_MODELS.map((model, idx) => (
            <Reveal key={model.title} delayMs={idx * 80} className="flex">
              <Card className="group card-lift flex flex-col justify-between p-5 bg-white w-full">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="card-badge-scale inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF5FF] text-xs font-bold text-[#0066FF]">
                      {model.number}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {model.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#0B1220] sm:text-base">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {model.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Engagement Chips + Full Engagement Arrangements in Expander */}
        <Reveal delayMs={120}>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#0B1220] sm:text-base">
                  Engagement Based on Business Requirements
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                  The engagement model, availability, responsibilities and
                  deliverables are agreed based on the organisation&apos;s
                  requirements.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {ENGAGEMENT_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-[#0066FF]/20 bg-[#EEF5FF] px-3 py-1 text-xs font-semibold text-[#0066FF] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <Expander
              label="View all 6 engagement arrangements"
              openLabel="Hide engagement details"
              className="mt-4"
            >
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-600 sm:text-sm">
                  HRBP support can be structured through different engagement
                  arrangements, depending on the organisation&apos;s
                  requirements:
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {ENGAGEMENT_ARRANGEMENTS.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2 text-xs text-slate-700 sm:text-sm"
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
