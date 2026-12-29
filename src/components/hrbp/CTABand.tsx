import React from "react";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTABandProps {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABand({
  eyebrow,
  heading,
  description,
  primaryLabel,
  primaryHref = "#enquiry-form",
  secondaryLabel,
  secondaryHref = "#hr-assessment",
}: CTABandProps) {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#081120] px-6 py-9 text-white shadow-[0_20px_48px_-16px_rgba(8,17,32,0.45)] sm:px-10 sm:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#0066FF]/25 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38E1FF]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-6 rounded-full bg-[#38E1FF]"
                  />
                  <span>{eyebrow}</span>
                </p>
              )}
              <h2 className="mt-2 text-2xl font-bold font-serif tracking-normal text-white sm:text-3xl">
                {heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <a
                href={primaryHref}
                className={cn(
                  buttonVariants({ variant: "white", size: "lg" }),
                  "justify-center rounded-full px-7 text-[#0B1220]"
                )}
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {secondaryLabel && (
                <a
                  href={secondaryHref}
                  className={cn(
                    buttonVariants({ variant: "whiteOutline", size: "lg" }),
                    "justify-center rounded-full px-7"
                  )}
                >
                  {secondaryLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
