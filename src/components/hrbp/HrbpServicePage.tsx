import React from "react";
import { SiteHeader } from "@/components/hrbp/SiteHeader";
import { HeroSection } from "@/components/hrbp/HeroSection";
import { ProblemStripSection } from "@/components/hrbp/ProblemStripSection";
import { UnderstandingSection } from "@/components/hrbp/UnderstandingSection";
import { ServicesScopeSection } from "@/components/hrbp/ServicesScopeSection";
import { BusinessValueSection } from "@/components/hrbp/BusinessValueSection";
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
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Problem Strip (Flowset-style 3 problem -> fix cards) */}
        <ProblemStripSection />

        {/* 3. What HRBP Does */}
        <UnderstandingSection />

        {/* 4. Services (8 numbered cards with accordion details) */}
        <ServicesScopeSection />

        {/* 5. Value & Deliverables */}
        <BusinessValueSection />

        {/* 6. Process (5 numbered steps + governance/review expanders) */}
        <ProcessStepsSection />

        {/* 7. Delivery & Engagement Models */}
        <DeliveryModelsSection />

        {/* 8. Who Benefits */}
        <WhoCanBenefitSection />

        {/* 9. Comparison Table */}
        <ComparisonTableSection />

        {/* 10. Why Vroutes */}
        <WhyVroutesSection />

        {/* 11. Assessment CTA Band */}
        <AssessmentSection />

        {/* 12. Experience & Case Studies */}
        <ExperienceAndCasesSection />

        {/* 13. FAQ (ONE accordion, 18 Q&A) */}
        <FAQAccordion />

        {/* 14. Closing CTA + Enquiry Form */}
        <ClosingAndEnquirySection />
      </main>

      <SiteFooter />
    </div>
  );
}
