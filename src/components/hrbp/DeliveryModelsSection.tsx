import React from "react";
import {
  Building,
  CalendarClock,
  CheckCircle2,
  Globe,
  Laptop,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  DELIVERY_MODELS,
  ENGAGEMENT_ARRANGEMENTS,
} from "@/data/hrbp-content";

const MODEL_ICONS = [Globe, Laptop, Building];

export function DeliveryModelsSection() {
  return (
    <section
      id="delivery-models"
      aria-labelledby="delivery-models-h2"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 06 · HRBP Delivery and Engagement Models"
          id="delivery-models-h2"
          title="Flexible HR Business Partnering Support"
          description="Organisations have different requirements depending on their size, workforce, internal HR capabilities and management structure. We offer flexible HRBP arrangements based on the level of support required."
        />

        {/* Virtual / Hybrid / On-site Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DELIVERY_MODELS.map((model, idx) => {
            const Icon = MODEL_ICONS[idx % MODEL_ICONS.length];
            return (
              <Card
                key={model.title}
                className="flex flex-col justify-between p-6 hover:border-[#0066FF]/35 hover:shadow-[0_12px_30px_-10px_rgba(0,102,255,0.12)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge variant="subtle">{model.tag}</Badge>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B1220]">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {model.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* White-label HR Business Partnering & Engagement Arrangements */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="p-6 sm:p-8 border-[#0066FF]/20 bg-gradient-to-br from-[#F4F8FF] to-white lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <Badge variant="brand">Seamless Integration</Badge>
                <h3 className="mt-1 text-lg font-bold text-[#0B1220] sm:text-xl">
                  White-label HR Business Partnering
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Where required, our HR professionals can work as an extension of
              the client&apos;s internal HR team under the client&apos;s brand,
              using agreed communication channels and company email
              arrangements.
            </p>
          </Card>

          <Card className="p-6 sm:p-8 bg-[#F8FAFC] lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0066FF] border border-slate-200 shadow-2xs">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[#0B1220] sm:text-xl">
                Engagement Based on Business Requirements
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              HRBP support can be structured through different engagement
              arrangements, depending on the organisation&apos;s requirements:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ENGAGEMENT_ARRANGEMENTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
              The engagement model, availability, responsibilities and
              deliverables are agreed based on the organisation&apos;s
              requirements.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
