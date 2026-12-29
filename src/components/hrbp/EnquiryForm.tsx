"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

/**
 * Front-end only demo enquiry form for client design approval.
 * NOTE (Demo): Does NOT send data to a backend API or email server;
 * displays an interactive confirmation state locally on submit.
 */
export function EnquiryForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo-only submission handler: no backend network request is made.
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_STATE);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <Card className="p-6 sm:p-8 bg-white border-[#0066FF]/25 shadow-[0_20px_50px_-15px_rgba(0,102,255,0.14)]">
        <div className="flex flex-col items-start gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5FF] text-[#0066FF]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xl font-bold text-[#0B1220]">
              Enquiry Recorded (Sample Preview)
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you,{" "}
              <span className="font-semibold text-[#0B1220]">
                {formData.name || "there"}
              </span>
              . Your HR Business Partnering requirement details have been
              captured in this front-end preview. For live enquiries, please
              reach Vroutes HR directly at{" "}
              <a
                href="mailto:business@vrouteshr.com"
                className="font-semibold text-[#0066FF] underline"
              >
                business@vrouteshr.com
              </a>{" "}
              or{" "}
              <a
                href="tel:+919346443353"
                className="font-semibold text-[#0066FF] underline"
              >
                +91 934-644-3353
              </a>
              .
            </p>
          </div>
          <Button type="button" variant="outline" onClick={handleReset}>
            Submit Another Enquiry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8 bg-white border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(11,18,32,0.10)]">
      <div className="mb-6">
        <p className="text-lg font-bold text-[#0B1220] sm:text-xl">
          Share Your HR Requirements
        </p>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Fill in your details below and our HR advisory team will review your
          priorities.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block text-xs font-semibold text-[#0B1220] mb-1.5"
            >
              Name <span className="text-[#0066FF]">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>
          <div>
            <label
              htmlFor="enquiry-company"
              className="block text-xs font-semibold text-[#0B1220] mb-1.5"
            >
              Company <span className="text-[#0066FF]">*</span>
            </label>
            <input
              id="enquiry-company"
              name="company"
              type="text"
              required
              value={formData.company}
              onChange={handleChange}
              placeholder="Organisation name"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-email"
              className="block text-xs font-semibold text-[#0B1220] mb-1.5"
            >
              Email <span className="text-[#0066FF]">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>
          <div>
            <label
              htmlFor="enquiry-phone"
              className="block text-xs font-semibold text-[#0B1220] mb-1.5"
            >
              Phone <span className="text-[#0066FF]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-semibold text-[#0B1220] mb-1.5"
          >
            Message <span className="text-[#0066FF]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Briefly describe your workforce requirements, team size or HRBP priorities..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/15"
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Submit Enquiry
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>

        <p className="text-[11px] text-slate-500 text-center">
          Sample front-end form preview. Direct contact:{" "}
          <a
            href="mailto:business@vrouteshr.com"
            className="text-[#0066FF] hover:underline"
          >
            business@vrouteshr.com
          </a>
        </p>
      </form>
    </Card>
  );
}
