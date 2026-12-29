import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { VroutesLogo } from "@/components/hrbp/SiteHeader";

const QUICK_SERVICE_LINKS = [
  {
    label: "HR Business Partner Services",
    href: "/hr-business-partner-services/",
  },
  { label: "HR Operations Outsourcing", href: "#" },
  { label: "Payroll Outsourcing", href: "#" },
  { label: "Hiring Services", href: "#" },
  { label: "Virtual CHRO", href: "#" },
  { label: "Performance Management", href: "#" },
  { label: "Contact", href: "#enquiry-form" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#081120] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top Row: Brand + Quick Links + Email */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/hr-business-partner-services/"
              className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-[#38E1FF]"
              aria-label="vroutesHR Home"
            >
              <VroutesLogo dark />
            </Link>
            <p className="mt-4 text-sm font-medium text-white">
              Vroutes Strategic Consulting LLP
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9DB2CE]">
              Connecting business priorities with practical people strategies,
              workforce planning, leadership advisory and organisational
              effectiveness.
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
              <Mail
                className="h-4 w-4 shrink-0 text-[#38E1FF]"
                aria-hidden="true"
              />
              <a
                href="mailto:business@vrouteshr.com"
                className="font-medium text-white hover:text-[#38E1FF] transition-colors break-all"
              >
                business@vrouteshr.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38E1FF]">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-[#38E1FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hyderabad & Toronto Office Cards */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#38E1FF]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#38E1FF]">
                  Hyderabad – India
                </p>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Krishe Emerald, Kondapur, Laxmi Cyber City, HITEC City,
                Hyderabad 500032
              </p>
              <a
                href="tel:+919346443353"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#38E1FF] transition-colors sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 text-[#0AB5FF]" aria-hidden="true" />
                +91 934-644-3353
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#38E1FF]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#38E1FF]">
                  Toronto – Canada
                </p>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                240 Richmond St W, Toronto ON M5V 1V6
              </p>
              <a
                href="tel:+16476009848"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#38E1FF] transition-colors sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 text-[#0AB5FF]" aria-hidden="true" />
                +1 (647) 600-9848
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9DB2CE] sm:flex-row sm:items-center">
          <p>
            © 2026 Vroutes HR (Vroutes Strategic Consulting LLP). All rights
            reserved.
          </p>
          <p>Hyderabad – India · Toronto – Canada</p>
        </div>
      </div>
    </footer>
  );
}
