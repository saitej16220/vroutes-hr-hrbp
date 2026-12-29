import React from "react";
import { SiteHeader } from "@/components/hrbp/SiteHeader";
import { HeroSection } from "@/components/hrbp/HeroSection";
import { UnderstandingSection } from "@/components/hrbp/UnderstandingSection";
import { ServicesScopeSection } from "@/components/hrbp/ServicesScopeSection";
import { BusinessValueSection } from "@/components/hrbp/BusinessValueSection";
import { CTABand } from "@/components/hrbp/CTABand";
import { ProcessStepsSection } from "@/components/hrbp/ProcessStepsSection";
import { DeliveryModelsSection } from "@/components/hrbp/DeliveryModelsSection";
import { WhoCanBenefitSection } from "@/components/hrbp/WhoCanBenefitSection";
import { ComparisonTableSection } from "@/components/hrbp/ComparisonTableSection";
import { WhyVroutesSection } from "@/components/hrbp/WhyVroutesSection";
import { AssessmentSection } from "@/components/hrbp/AssessmentSection";
import { ExperienceAndCasesSection } from "@/components/hrbp/ExperienceAndCasesSection";
import { FAQAccordion } from "@/components/hrbp/FAQAccordion";
import { ClosingAndEnquirySection } from "@/components/hrbp/ClosingAndEnquirySection";
import { SiteFooter } from "@/components/hrbp/SiteFooter";
import { HRBP_FAQS } from "@/data/hrbp-content";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "HR Business Partner Services",
      serviceType: "HR Business Partner Services",
      description:
        "Vroutes HR provides HR Business Partner services across India, helping businesses with workforce planning, performance management, leadership advisory, employee relations and organisational effectiveness.",
      provider: {
        "@type": "Organization",
        name: "Vroutes HR (Vroutes Strategic Consulting LLP)",
        email: "business@vrouteshr.com",
        telephone: "+91-934-644-3353",
        areaServed: ["India", "Canada"],
      },
      url: "/hr-business-partner-services/",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "/services/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "HR Business Partner Services",
          item: "/hr-business-partner-services/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: HRBP_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export function HrbpServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1220]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      <SiteHeader />

      <main className="flex-1">
        {/* Section 01 – Hero Banner */}
        <HeroSection />

        {/* Section 02 – Understanding HR Business Partnering */}
        <UnderstandingSection />

        {/* Section 03 – What We Support Through HR Business Partnering */}
        <ServicesScopeSection />

        {/* Section 04 – Business Value and HRBP Deliverables */}
        <BusinessValueSection />

        {/* Mid-page Strategic CTA Band */}
        <CTABand
          eyebrow="Practical HRBP Support"
          heading="Align People Decisions With Business Priorities"
          description="Whether you need support with workforce planning, performance management, manager advisory or organisational clarity, we structure HRBP support around your business needs."
          primaryLabel="Discuss Your HR Requirements"
          primaryHref="#enquiry-form"
          secondaryLabel="Request an HR Assessment"
          secondaryHref="#hr-assessment"
        />

        {/* Section 05 – How Our HRBP Engagement Works */}
        <ProcessStepsSection />

        {/* Section 06 – HRBP Delivery and Engagement Models */}
        <DeliveryModelsSection />

        {/* Section 07 – Who Can Benefit From HRBP Services? */}
        <WhoCanBenefitSection />

        {/* Section 08 – HR Business Partnering vs Other HR Services */}
        <ComparisonTableSection />

        {/* Section 09 – Why Work With Vroutes HR? */}
        <WhyVroutesSection />

        {/* Section 10 – HRBP Assessment and Consulting */}
        <AssessmentSection />

        {/* Section 11 – Experience and Business Context + Case Studies */}
        <ExperienceAndCasesSection />

        {/* Section 12 – Frequently Asked Questions (All 18 FAQs) */}
        <FAQAccordion />

        {/* Section 13 – Closing CTA + Enquiry Form */}
        <ClosingAndEnquirySection />
      </main>

      <SiteFooter />
    </div>
  );
}
