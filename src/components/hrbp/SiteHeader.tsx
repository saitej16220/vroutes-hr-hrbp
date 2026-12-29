"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About Us", href: "#understanding-hrbp" },
  { label: "Our Expertise", href: "#business-value" },
  { label: "Our Services", href: "#services-scope" },
  { label: "Our Clients", href: "#who-can-benefit" },
  { label: "HR & Business Insights", href: "#experience-context" },
  { label: "Contact Us", href: "#enquiry-form" },
];

export function VroutesLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex flex-col items-start leading-none select-none">
      {/* Three overlapping blue/cyan dots above vroutesHR */}
      <span className="flex items-center -space-x-1 mb-0.5 ml-0.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#0066FF]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#0AB5FF]/90" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#38E1FF]/90" />
      </span>
      <span
        className={cn(
          "text-xl font-bold tracking-tight",
          dark ? "text-white" : "text-[#0B1220]"
        )}
      >
        vroutes<span className={dark ? "text-[#38E1FF]" : "text-[#0066FF]"}>HR</span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
      {/* Top scroll progress bar in brand blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#0066FF] via-[#0AB5FF] to-[#38E1FF] will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        <Link
          href="/hr-business-partner-services/"
          className="group shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#0066FF]"
          aria-label="vroutesHR Home"
        >
          <VroutesLogo />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-slate-700 transition-colors hover:text-[#0066FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#enquiry-form"
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "hidden sm:inline-flex rounded-full px-5"
            )}
          >
            Talk to our HR team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-[#F4F8FF] hover:text-[#0066FF] xl:hidden cursor-pointer"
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

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg xl:hidden"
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
                  "w-full justify-center rounded-full"
                )}
              >
                Talk to our HR team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
