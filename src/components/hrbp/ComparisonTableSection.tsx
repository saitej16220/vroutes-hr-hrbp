import React from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { SERVICE_COMPARISON_ROWS } from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function ComparisonTableSection() {
  return (
    <section
      id="service-comparison"
      aria-labelledby="service-comparison-h2"
      className="bg-[#F4F8FF] py-12 sm:py-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="HRBP vs Other HR Services"
              id="service-comparison-h2"
              title="Which HR Support Does Your Organisation Need?"
              description="Businesses may need different levels of HR support depending on their existing HR function, workforce and management requirements. Understanding the difference can help identify the right engagement."
            />
            <a
              href="#enquiry-form"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline shrink-0"
            >
              Compare options
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#0B1220] text-white">
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                    >
                      Service
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                    >
                      What the client receives
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#38E1FF]"
                    >
                      Best suited for
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {SERVICE_COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.service}
                      className={cn(
                        "transition-colors duration-200 border-l-2",
                        row.isHighlighted
                          ? "bg-[#EEF5FF]/70 border-l-[#0066FF] hover:bg-[#DCEBFF]/60"
                          : "bg-white border-l-transparent hover:bg-[#F4F8FF] hover:border-l-[#0AB5FF]"
                      )}
                    >
                      <td className="px-4 py-3.5 align-top sm:w-[24%]">
                        <div className="flex flex-col items-start gap-1">
                          <span className="text-xs font-bold text-[#0B1220] sm:text-sm">
                            {row.service}
                          </span>
                          {row.isHighlighted && (
                            <Badge variant="brand">This Service</Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-700 align-top sm:w-[40%] sm:text-sm">
                        {row.receives}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 align-top sm:w-[36%] sm:text-sm">
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            These services can also complement each other. The appropriate
            arrangement depends on the organisation&apos;s needs and the
            responsibilities it wants to outsource or strengthen. Explore{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              HR Operations Outsourcing
            </a>
            ,{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              Payroll Outsourcing
            </a>
            ,{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              Hiring Services
            </a>
            ,{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              Virtual CHRO
            </a>
            , and{" "}
            <a
              href="#"
              className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
            >
              Performance Management
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
