import React from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { EnquiryForm } from "@/components/hrbp/EnquiryForm";
import { cn } from "@/lib/utils";

export function ClosingAndEnquirySection() {
  return (
    <section
      id="enquiry-form"
      aria-labelledby="closing-cta-h2"
      className="bg-white py-14 sm:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Closing CTA Copy */}
          <Reveal className="lg:col-span-6">
            <p className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AB5FF]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 rounded-full bg-[#0066FF]"
              />
              <span>Get Started</span>
            </p>
            <h2
              id="closing-cta-h2"
              className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl lg:text-[34px] lg:leading-tight"
            >
              Looking for an HR Business Partner Who Understands Your Business?
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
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
                  "justify-center rounded-full px-7"
                )}
              >
                Talk to Our HR Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#hr-assessment"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "justify-center rounded-full px-7"
                )}
              >
                Request an HR Assessment
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#0AB5FF]">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#0066FF]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:business@vrouteshr.com"
                  className="text-xs font-semibold text-[#0B1220] hover:text-[#0066FF] truncate sm:text-sm"
                >
                  business@vrouteshr.com
                </a>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#0AB5FF]">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0066FF]"
                  aria-hidden="true"
                />
                <a
                  href="tel:+919346443353"
                  className="text-xs font-semibold text-[#0B1220] hover:text-[#0066FF] sm:text-sm"
                >
                  +91 934-644-3353
                </a>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:col-span-2 transition-colors hover:border-[#0AB5FF]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                  aria-hidden="true"
                />
                <div className="text-xs text-[#0B1220] sm:text-sm space-y-1">
                  <p>
                    <strong>Hyderabad:</strong> Krishe Emerald, Kondapur, Laxmi
                    Cyber City, HITEC City, Hyderabad 500032
                  </p>
                  <p>
                    <strong>Toronto:</strong> 240 Richmond St W, Toronto ON M5V
                    1V6 · +1 (647) 600-9848
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
