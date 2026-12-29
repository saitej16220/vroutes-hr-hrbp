import React from "react";
import { ArrowRight, Building2, Layers, Users } from "lucide-react";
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
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#F9FBFF] to-white border-b border-slate-200/70"
    >
      {/* Slow shifting brand-blue gradient accents */}
      <div
        aria-hidden="true"
        className="hero-orb-shift pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-gradient-to-br from-[#0066FF]/12 via-[#0AB5FF]/12 to-[#38E1FF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-orb-shift pointer-events-none absolute bottom-0 left-1/3 h-[220px] w-[220px] rounded-full bg-gradient-to-tr from-[#38E1FF]/10 via-[#0AB5FF]/8 to-transparent blur-2xl"
        style={{ animationDelay: "-5s" }}
      />

      {/* Breadcrumb bar under header */}
      <div className="relative border-b border-slate-200/60 bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="hero-reveal">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <li>
                <a href="#" className="hover:text-[#0066FF] transition-colors">
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-300">
                /
              </li>
              <li>
                <a
                  href="#services-scope"
                  className="hover:text-[#0066FF] transition-colors"
                >
                  Services
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-300">
                /
              </li>
              <li aria-current="page" className="font-medium text-[#0B1220]">
                HR Business Partner Services
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <p
              className="hero-reveal mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AB5FF]"
              style={{ animationDelay: "40ms" }}
            >
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 rounded-full bg-[#0066FF]"
              />
              <span>Vroutes HR · HR Business Partner Services</span>
            </p>

            <h1
              id="hero-h1"
              className="hero-reveal text-4xl font-bold tracking-tight text-[#0B1220] sm:text-5xl lg:text-[54px] lg:leading-[1.08]"
              style={{ animationDelay: "100ms" }}
            >
              HR Business Partner Services
            </h1>

            <h2
              className="hero-reveal mt-4 text-lg font-medium leading-snug text-[#0B1220]/85 sm:text-xl lg:text-2xl"
              style={{ animationDelay: "170ms" }}
            >
              Connecting Business Priorities with People and Organisational
              Effectiveness
            </h2>

            <p
              className="hero-reveal mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base"
              style={{ animationDelay: "220ms" }}
            >
              Business decisions are closely connected to people, leadership and
              organisational capability. As businesses grow, they need more than
              routine HR administration. They need experienced HR professionals
              who understand business requirements and help management address
              workforce and organisational challenges.
            </p>

            {/* 4 Quick Chips */}
            <div
              className="hero-reveal mt-5 flex flex-wrap gap-2"
              style={{ animationDelay: "270ms" }}
            >
              {QUICK_CHIPS.map((chip) => (
                <a
                  key={chip}
                  href="#services-scope"
                  className="inline-flex items-center rounded-full border border-[#0066FF]/20 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1220] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0AB5FF] hover:text-[#0066FF]"
                >
                  {chip}
                </a>
              ))}
            </div>

            {/* Primary Blue Pill + White Outline Secondary CTAs */}
            <div
              className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "330ms" }}
            >
              <a
                href="#enquiry-form"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto justify-center rounded-full px-7"
                )}
              >
                Discuss Your HR Requirements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services-scope"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto justify-center rounded-full px-7 bg-white border-slate-300"
                )}
              >
                Explore Our HR Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Remaining verbatim Hero paragraphs inside SEO-visible Expander */}
            <div className="hero-reveal" style={{ animationDelay: "400ms" }}>
              <Expander
                label="Read full service overview"
                openLabel="Hide service overview"
                className="mt-6"
              >
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-3 text-sm leading-relaxed text-slate-600">
                  <p>
                    Vroutes HR provides HR Business Partner services to
                    organisations looking for experienced HR support in
                    workforce planning, performance management, employee
                    relations, leadership advisory, talent development and
                    organisational effectiveness.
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

          {/* Right Column: Three Overlapping Translucent Blue/Cyan Circles Diagram */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="hero-reveal hero-float relative w-full max-w-[380px] aspect-square"
              style={{ animationDelay: "220ms" }}
              aria-label="HRBP alignment diagram connecting Business priorities, People, and Organisational effectiveness"
            >
              {/* Top circle: Business priorities */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 flex h-[56%] w-[56%] flex-col items-center justify-start rounded-full border border-[#0066FF]/25 bg-[#0066FF]/12 pt-8 text-center backdrop-blur-[2px]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0066FF] shadow-xs">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-2 max-w-[120px] text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                  Business priorities
                </p>
              </div>

              {/* Bottom-left circle: People */}
              <div className="absolute bottom-4 left-2 flex h-[56%] w-[56%] flex-col items-start justify-end rounded-full border border-[#0AB5FF]/30 bg-[#0AB5FF]/15 pb-9 pl-7 text-left backdrop-blur-[2px]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0AB5FF] shadow-xs">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-2 text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                  People
                </p>
              </div>

              {/* Bottom-right circle: Organisational effectiveness */}
              <div className="absolute bottom-4 right-2 flex h-[56%] w-[56%] flex-col items-end justify-end rounded-full border border-[#38E1FF]/45 bg-[#38E1FF]/20 pb-8 pr-6 text-right backdrop-blur-[2px]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0066FF] shadow-xs">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-2 max-w-[120px] text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                  Organisational effectiveness
                </p>
              </div>

              {/* Center Badge: Your HRBP */}
              <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#0066FF] to-[#0AB5FF] text-white shadow-[0_14px_34px_-8px_rgba(0,102,255,0.45)] ring-4 ring-white">
                <Users className="h-5 w-5 text-[#38E1FF] mb-1" aria-hidden="true" />
                <span className="text-xs font-bold tracking-tight sm:text-sm">
                  Your HRBP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
