import React from "react";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  Users,
  BarChart3,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_PILLARS = [
  {
    label: "Workforce Planning",
    sublabel: "Manpower & capacity alignment",
    icon: Compass,
  },
  {
    label: "Performance Management",
    sublabel: "KRAs, KPIs & accountability",
    icon: TrendingUp,
  },
  {
    label: "Leadership Advisory",
    sublabel: "Manager & decision support",
    icon: Users,
  },
  {
    label: "Organisation Effectiveness",
    sublabel: "Structure & role clarity",
    icon: Layers,
  },
  {
    label: "Talent & Succession",
    sublabel: "Critical role continuity",
    icon: ShieldCheck,
  },
  {
    label: "HR Analytics & Governance",
    sublabel: "Structured leadership insights",
    icon: BarChart3,
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-h1"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#F9FBFF] to-white border-b border-slate-200/70"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#0066FF]/10 via-[#0AB5FF]/10 to-[#38E1FF]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <li>
              <a href="#" className="hover:text-[#0066FF] transition-colors">
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </li>
            <li>
              <a href="#services-scope" className="hover:text-[#0066FF] transition-colors">
                Services
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </li>
            <li aria-current="page" className="font-medium text-[#0066FF]">
              HR Business Partner Services
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Verbatim Copy */}
          <div className="lg:col-span-7">
            <Badge variant="brand" className="mb-4">
              Vroutes HR · Strategic HR Consulting
            </Badge>

            <h1
              id="hero-h1"
              className="text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl lg:text-[44px] lg:leading-[1.15]"
            >
              HR Business Partner Services
            </h1>

            <h2 className="mt-4 text-lg font-semibold leading-snug text-[#0066FF] sm:text-xl lg:text-2xl">
              Connecting Business Priorities with People and Organisational
              Effectiveness
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Business decisions are closely connected to people, leadership
                and organisational capability. As businesses grow, they need more
                than routine HR administration. They need experienced HR
                professionals who understand business requirements and help
                management address workforce and organisational challenges.
              </p>
              <p>
                Vroutes HR provides HR Business Partner services to
                organisations looking for experienced HR support in workforce
                planning, performance management, employee relations, leadership
                advisory, talent development and organisational effectiveness.
              </p>
              <p>
                Our HR Business Partners work alongside management teams,
                understand business priorities and help translate them into
                practical people strategies and actions (complementing our broader{" "}
                <a
                  href="#"
                  className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
                >
                  HR consulting services
                </a>
                ).
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#enquiry-form"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto justify-center"
                )}
              >
                Discuss Your HR Requirements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services-scope"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto justify-center"
                )}
              >
                Explore Our HR Services
              </a>
            </div>
          </div>

          {/* Right Column — Abstract People & Business Alignment Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-[20px] border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_20px_50px_-15px_rgba(0,102,255,0.12)]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                    HRBP Alignment Framework
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B1220]">
                    Business Priorities → People Strategy
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {HERO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#0AB5FF]/40 hover:bg-[#F4F8FF]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0066FF] shadow-xs border border-slate-100">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0B1220] leading-tight">
                            {pillar.label}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 leading-tight">
                            {pillar.sublabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#0AB5FF] p-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-white/85">
                      Delivery Options
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">
                      Virtual · Hybrid · On-site · White-label
                    </p>
                  </div>
                  <a
                    href="#delivery-models"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs hover:bg-white/25 transition-colors"
                  >
                    View Models
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
