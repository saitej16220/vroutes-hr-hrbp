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
    <section className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#0066FF] via-[#0077FF] to-[#0AB5FF] px-6 py-8 text-white shadow-[0_18px_40px_-12px_rgba(0,102,255,0.35)] sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#38E1FF]/20 blur-2xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38E1FF]">
                  {eyebrow}
                </p>
              )}
              <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <a
                href={primaryHref}
                className={cn(
                  buttonVariants({ variant: "white", size: "lg" }),
                  "justify-center"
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
                    "justify-center"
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
