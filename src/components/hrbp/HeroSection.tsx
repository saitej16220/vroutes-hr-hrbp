import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Expander } from "@/components/ui/expander";
import { cn } from "@/lib/utils";

const QUICK_CHIPS = [
  "Workforce Planning",
  "Performance",
  "Leadership Advisory",
  "Organisation Effectiveness",
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-h1"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#FAFCFF] to-white border-b border-slate-200/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[360px] rounded-full bg-gradient-to-br from-[#0066FF]/10 via-[#0AB5FF]/10 to-[#38E1FF]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <li>
              <a href="#" className="hover:text-[#0066FF] transition-colors">
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </li>
            <li>
              <a
                href="#services-scope"
                className="hover:text-[#0066FF] transition-colors"
              >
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

        <div className="max-w-3xl">
          <Badge variant="brand" className="mb-4">
            Vroutes HR · HR Business Partner Services
          </Badge>

          <h1
            id="hero-h1"
            className="text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl lg:text-[48px] lg:leading-[1.12]"
          >
            HR Business Partner Services
          </h1>

          <h2 className="mt-3 text-base font-medium leading-snug text-slate-600 sm:text-xl">
            Connecting Business Priorities with People and Organisational
            Effectiveness
          </h2>

          {/* 4 Quick Chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {QUICK_CHIPS.map((chip) => (
              <a
                key={chip}
                href="#services-scope"
                className="inline-flex items-center rounded-full border border-[#0066FF]/20 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1220] shadow-2xs transition-colors hover:border-[#0066FF] hover:text-[#0066FF]"
              >
                {chip}
              </a>
            ))}
          </div>

          {/* 2 CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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

          {/* Full Verbatim Hero Overview in SEO-visible Expander */}
          <Expander
            label="Read full service overview"
            openLabel="Hide service overview"
            className="mt-6"
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-3 text-sm leading-relaxed text-slate-600">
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
                practical people strategies and actions (complementing our
                broader{" "}
                <a
                  href="#"
                  className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
                >
                  HR consulting services
                </a>
                ).
              </p>
            </div>
          </Expander>
        </div>
      </div>
    </section>
  );
}
