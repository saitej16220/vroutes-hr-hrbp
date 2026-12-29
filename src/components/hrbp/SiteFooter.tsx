import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const QUICK_SERVICE_LINKS = [
  { label: "HR Business Partner Services", href: "/hr-business-partner-services/" },
  { label: "HR Operations Outsourcing", href: "#" },
  { label: "Payroll Outsourcing", href: "#" },
  { label: "Hiring Services", href: "#" },
  { label: "Virtual CHRO", href: "#" },
  { label: "Performance Management", href: "#" },
  { label: "Contact", href: "#enquiry-form" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-5">
            <Link
              href="/hr-business-partner-services/"
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0066FF] to-[#0AB5FF] text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M5 7l7 10 7-10"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="6" r="1.8" fill="#38E1FF" />
                </svg>
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                Vroutes <span className="text-[#38E1FF]">HR</span>
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-white">
              Vroutes Strategic Consulting LLP
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Connecting business priorities with practical people strategies,
              workforce planning, leadership advisory and organisational
              effectiveness.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#38E1FF]">
              HR Services &amp; Quick Links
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

          {/* Contact */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#38E1FF]">
              Connect With Us
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0AB5FF]"
                  aria-hidden="true"
                />
                <span>Hyderabad – India / Toronto – Canada</span>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#0AB5FF]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:business@vrouteshr.com"
                  className="hover:text-[#38E1FF] transition-colors break-all"
                >
                  business@vrouteshr.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0AB5FF]"
                  aria-hidden="true"
                />
                <a
                  href="tel:+919346443353"
                  className="hover:text-[#38E1FF] transition-colors"
                >
                  +91 934-644-3353
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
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
