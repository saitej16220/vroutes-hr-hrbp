import React from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
      className="bg-[#F4F8FF] py-14 sm:py-18 lg:py-22 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Section 11 · Experience and Business Context"
              id="experience-h2"
              title="Our Experience in Supporting Business and People Decisions"
              subtitle="HR Expertise Across Different Business Environments"
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Effective HR Business Partnering requires an understanding of
                how different organisations operate, manage their people and
                address workforce challenges.
              </p>
              <p>
                Our wider HR experience across industries and HR functions
                helps us approach business and people-related requirements with
                practical understanding.
              </p>
              <p className="font-medium text-[#0B1220]">
                We believe HR recommendations should be practical, relevant to
                the organisation and capable of being implemented within its
                business environment.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card className="p-6 sm:p-8 bg-white">
              <p className="text-base font-bold text-[#0B1220]">
                Depending on the engagement, our experience can be applied to:
              </p>
              <ul className="mt-4 space-y-3">
                {EXPERIENCE_APPLICATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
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
          </div>
        </div>

        {/* Case Studies and Engagement Examples */}
        <div id="case-studies" className="mt-14 scroll-mt-24">
          <div className="max-w-3xl">
            <Badge variant="brand" className="mb-3">
              Case Studies &amp; Engagement Examples
            </Badge>
            <h3 className="text-xl font-bold text-[#0B1220] sm:text-2xl">
              Case Studies and Engagement Examples
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Where appropriate, Vroutes HR can showcase selected HR assignments
              and anonymised case studies explaining the business challenge,
              assessment, recommendations, implementation support and outcomes.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Each case study should be based on actual work undertaken and
              supported by verified information.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CASE_STUDIES.map((cs) => (
              <article key={cs.id} className="flex">
                <Card className="flex flex-col justify-between p-6 sm:p-8 bg-white border-slate-200/90 hover:border-[#0066FF]/35 transition-colors w-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="cyan">{cs.number}</Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-[#0066FF]" aria-hidden="true" />
                        {cs.engagementPeriodLabel}: {cs.engagementPeriodValue}
                      </span>
                    </div>

                    <p className="mt-4 text-lg font-bold leading-snug text-[#0B1220] sm:text-xl">
                      {cs.title}
                    </p>

                    {/* Client Meta Chips */}
                    <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 sm:grid-cols-3">
                      <div className="flex items-start gap-2">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            Client
                          </p>
                          <p className="text-xs font-semibold text-[#0B1220]">
                            {cs.client}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Briefcase
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            Industry
                          </p>
                          <p className="text-xs font-semibold text-[#0B1220]">
                            {cs.industry}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Globe
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            Business Presence
                          </p>
                          <p className="text-xs font-semibold text-[#0B1220]">
                            {cs.businessPresence}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Understanding the Challenge */}
                    <div className="mt-6">
                      <p className="text-sm font-bold text-[#0066FF] uppercase tracking-wide">
                        {cs.understandingTitle}
                      </p>
                      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-600">
                        {cs.understandingParagraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>

                    {/* How Vroutes HR Approached It */}
                    <div className="mt-6">
                      <p className="text-sm font-bold text-[#0066FF] uppercase tracking-wide">
                        {cs.approachTitle}
                      </p>
                      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-600">
                        {cs.approachIntro.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                      <ul className="mt-3 space-y-2">
                        {cs.approachBullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      {cs.approachNote && (
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {cs.approachNote}
                        </p>
                      )}
                    </div>

                    {/* Follow Up / Developing Framework */}
                    <div className="mt-6">
                      <p className="text-sm font-bold text-[#0066FF] uppercase tracking-wide">
                        {cs.followUpTitle}
                      </p>
                      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-600">
                        {cs.followUpParagraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                      {cs.followUpBullets && (
                        <ul className="mt-3 space-y-2">
                          {cs.followUpBullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#0AB5FF]"
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* The Outcome */}
                  <div className="mt-6 rounded-xl border border-[#0066FF]/20 bg-[#EEF5FF]/70 p-5">
                    <div className="flex items-center gap-2">
                      <TrendingUp
                        className="h-4 w-4 text-[#0066FF]"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-bold text-[#0B1220] uppercase tracking-wide">
                        {cs.outcomeTitle}
                      </p>
                    </div>
                    <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                      {cs.outcomeParagraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    <p className="mt-3 border-t border-[#0066FF]/15 pt-3 text-sm font-medium leading-relaxed text-[#0B1220]">
                      {cs.largerImpact}
                    </p>
                  </div>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
