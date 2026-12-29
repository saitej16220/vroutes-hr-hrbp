import React from "react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/hrbp/SectionHeading";
import { SERVICE_COMPARISON_ROWS } from "@/data/hrbp-content";
import { cn } from "@/lib/utils";

export function ComparisonTableSection() {
  return (
    <section
      id="service-comparison"
      aria-labelledby="service-comparison-h2"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 08 · HR Business Partnering vs Other HR Services"
          id="service-comparison-h2"
          title="Which HR Support Does Your Organisation Need?"
          description="Businesses may need different levels of HR support depending on their existing HR function, workforce and management requirements. Understanding the difference can help identify the right engagement."
        />

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(11,18,32,0.08)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0B1220] text-white">
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider sm:text-sm"
                  >
                    Service
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider sm:text-sm"
                  >
                    What the client receives
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider sm:text-sm"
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
                      "transition-colors",
                      row.isHighlighted
                        ? "bg-[#EEF5FF]/70"
                        : "bg-white hover:bg-[#F8FAFC]"
                    )}
                  >
                    <td className="px-6 py-4 align-top sm:w-[24%]">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className="text-sm font-bold text-[#0B1220] sm:text-base">
                          {row.service}
                        </span>
                        {row.isHighlighted && (
                          <Badge variant="brand">This Service</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-slate-700 align-top sm:w-[40%]">
                      {row.receives}
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-slate-600 align-top sm:w-[36%]">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            These services can also complement each other. The appropriate
            arrangement depends on the organisation&apos;s needs and the
            responsibilities it wants to outsource or strengthen. Explore
            related capabilities including{" "}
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
        </div>
      </div>
    </section>
  );
}
