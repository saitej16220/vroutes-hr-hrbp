import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Expander } from "@/components/ui/expander";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import {
  CASE_STUDIES,
  EXPERIENCE_APPLICATIONS,
} from "@/data/hrbp-content";

export function ExperienceAndCasesSection() {
  return (
    <section
      id="experience-context"
      aria-labelledby="experience-h2"
      className="bg-white py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Experience & Business Context"
              id="experience-h2"
              title="Our Experience in Supporting Business and People Decisions"
              subtitle="HR Expertise Across Different Business Environments"
              description="Effective HR Business Partnering requires an understanding of how different organisations operate, manage their people and address workforce challenges. Our wider HR experience across industries and HR functions helps us approach business and people-related requirements with practical understanding."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Discuss your context
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <p className="mt-4 text-sm font-medium text-[#0B1220]">
            We believe HR recommendations should be practical, relevant to the
            organisation and capable of being implemented within its business
            environment.
          </p>

          {/* Application Chips */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Depending on the engagement, our experience can be applied to:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EXPERIENCE_APPLICATIONS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-medium text-[#0B1220] transition-colors hover:border-[#0AB5FF] hover:bg-[#F4F8FF]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Case Studies inside concise Expander (full content preserved in DOM) */}
        <div id="case-studies" className="mt-8 scroll-mt-24">
          <Expander
            label="View Case Studies & Engagement Examples (Newwave & Quantspro)"
            openLabel="Hide Case Studies"
          >
            <div className="rounded-2xl border border-slate-200 bg-[#F4F8FF] p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#0B1220] sm:text-lg">
                Case Studies and Engagement Examples
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Where appropriate, Vroutes HR can showcase selected HR
                assignments and anonymised case studies explaining the business
                challenge, assessment, recommendations, implementation support
                and outcomes. Each case study should be based on actual work
                undertaken and supported by verified information.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {CASE_STUDIES.map((cs) => (
                  <article key={cs.id} className="flex">
                    <Card className="card-lift flex flex-col justify-between p-5 sm:p-6 bg-white w-full">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="cyan">{cs.number}</Badge>
                          <span className="text-xs font-medium text-slate-500">
                            {cs.engagementPeriodLabel}:{" "}
                            {cs.engagementPeriodValue}
                          </span>
                        </div>
                        <p className="mt-3 text-base font-bold leading-snug text-[#0B1220]">
                          {cs.title}
                        </p>
                        <p className="mt-2 text-xs text-slate-600">
                          <strong>Client:</strong> {cs.client} ·{" "}
                          <strong>Industry:</strong> {cs.industry} ·{" "}
                          <strong>Presence:</strong> {cs.businessPresence}
                        </p>

                        <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          <p className="font-bold text-[#0066FF] uppercase">
                            {cs.understandingTitle}
                          </p>
                          {cs.understandingParagraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>

                        <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          <p className="font-bold text-[#0066FF] uppercase">
                            {cs.approachTitle}
                          </p>
                          {cs.approachIntro.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                          <ul className="space-y-1.5 pt-1">
                            {cs.approachBullets.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          {cs.approachNote && <p>{cs.approachNote}</p>}
                        </div>

                        <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          <p className="font-bold text-[#0066FF] uppercase">
                            {cs.followUpTitle}
                          </p>
                          {cs.followUpParagraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                          {cs.followUpBullets && (
                            <ul className="space-y-1.5 pt-1">
                              {cs.followUpBullets.map((b) => (
                                <li key={b} className="flex items-start gap-2">
                                  <CheckCircle2
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0AB5FF]"
                                    aria-hidden="true"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 rounded-xl border border-[#0066FF]/20 bg-[#EEF5FF]/70 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        <p className="font-bold text-[#0B1220] uppercase">
                          {cs.outcomeTitle}
                        </p>
                        {cs.outcomeParagraphs.map((p) => (
                          <p key={p} className="mt-1.5">
                            {p}
                          </p>
                        ))}
                        <p className="mt-2 border-t border-[#0066FF]/15 pt-2 font-medium text-[#0B1220]">
                          {cs.largerImpact}
                        </p>
                      </div>
                    </Card>
                  </article>
                ))}
              </div>
            </div>
          </Expander>
        </div>
      </div>
    </section>
  );
}
