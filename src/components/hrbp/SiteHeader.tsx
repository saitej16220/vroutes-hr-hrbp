"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#experience-context" },
  { label: "Services", href: "#services-scope" },
  { label: "Contact", href: "#enquiry-form" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-shadow duration-200",
        scrolled
          ? "border-slate-200 shadow-[0_8px_24px_-12px_rgba(11,18,32,0.12)]"
          : "border-slate-200/80 shadow-none"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Wordmark Logo */}
        <Link
          href="/hr-business-partner-services/"
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#0066FF] rounded-lg"
          aria-label="Vroutes HR Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0066FF] to-[#0AB5FF] text-white shadow-sm shadow-[#0066FF]/25 transition-transform duration-200 group-hover:scale-105">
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
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-[#0B1220]">
              Vroutes <span className="text-[#0066FF]">HR</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-slate-500 uppercase">
              Strategic Consulting
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#0066FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Tablet & Desktop CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <a
            href="#enquiry-form"
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "hidden sm:inline-flex"
            )}
          >
            Discuss Your HR Requirements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-[#F4F8FF] hover:text-[#0066FF] lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#F4F8FF] hover:text-[#0066FF]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 sm:hidden">
              <a
                href="#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants({ variant: "primary", size: "md" }),
                  "w-full justify-center"
                )}
              >
                Discuss Your HR Requirements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
