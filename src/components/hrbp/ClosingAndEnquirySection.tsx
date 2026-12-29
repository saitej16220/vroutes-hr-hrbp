import React from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { EnquiryForm } from "@/components/hrbp/EnquiryForm";
import { cn } from "@/lib/utils";

export function ClosingAndEnquirySection() {
  return (
    <section
      id="enquiry-form"
      aria-labelledby="closing-cta-h2"
      className="bg-gradient-to-b from-[#F4F8FF] to-[#EEF5FF] py-14 sm:py-18 lg:py-22 border-t border-slate-200/80 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Closing CTA Copy */}
          <div className="lg:col-span-6">
            <Badge variant="brand" className="mb-3">
              Section 13 · Closing CTA
            </Badge>
            <h2
              id="closing-cta-h2"
              className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl lg:text-[34px] lg:leading-tight"
            >
              Looking for an HR Business Partner Who Understands Your Business?
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                People-related decisions have a direct influence on how
                organisations perform, grow and manage change. Whether you need
                support with workforce planning, leadership advisory, performance
                management, employee relations or organisational effectiveness,
                Vroutes HR can work alongside your management team.
              </p>
              <p>
                You can engage our HR Business Partnering services on an hourly,
                weekly, monthly or project basis, depending on your
                requirements. Our services start from ₹5,000 per month, subject
                to the agreed scope of work.
              </p>
              <p>
                Share your business requirements with us. We will understand
                your current HR needs and discuss how an HR Business Partnering
                arrangement can support your organisation. You can also{" "}
                <a
                  href="#"
                  className="font-medium text-[#0066FF] underline decoration-[#0066FF]/30 underline-offset-4 hover:decoration-[#0066FF]"
                >
                  explore our HR services
                </a>{" "}
                for complementary HR support.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#enquiry-name"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "justify-center"
                )}
              >
                Talk to Our HR Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#hr-assessment"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "justify-center"
                )}
              >
                Request an HR Assessment
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href="mailto:business@vrouteshr.com"
                    className="text-sm font-semibold text-[#0B1220] hover:text-[#0066FF] truncate block"
                  >
                    business@vrouteshr.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <a
                    href="tel:+919346443353"
                    className="text-sm font-semibold text-[#0B1220] hover:text-[#0066FF]"
                  >
                    +91 934-644-3353
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:col-span-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0066FF]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Offices</p>
                  <p className="text-sm font-semibold text-[#0B1220]">
                    Hyderabad – India &nbsp;|&nbsp; Toronto – Canada
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-6">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
