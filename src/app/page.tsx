import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickConsultationSection } from "@/components/home/QuickConsultationSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { WhyWorkWithUsSection } from "@/components/home/WhyWorkWithUsSection";
import { OurProcessSection } from "@/components/home/OurProcessSection";
import { OfficeLocationsSection } from "@/components/home/locations/OfficeLocationsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FinalContactStrip } from "@/components/home/FinalContactStrip";
import { buildPageMetadata } from "@/lib/seo";
import { getHomepageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "UK Immigration Advisers | Visa Direct Immigration",
  description:
    "IAA-regulated UK immigration advisers in Ilford, Bristol & Birmingham. Spouse, student, work & sponsor licence visas. Book a fixed-fee consultation today.",
  path: "/",
});

export default function HomePage() {
  const homepageSchema = getHomepageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Consultation Section */}
      <QuickConsultationSection />

      {/* 3. About Visa Direct Immigration */}
      <AboutSection />

      {/* 4. Our Immigration Services */}
      <ServicesGridSection />

      {/* 5. Google Business Profile Reviews Slider */}
      <GoogleReviewsSection />

      {/* 6. Why Work With Our Team */}
      <WhyWorkWithUsSection />

      {/* 7. Our Process */}
      <OurProcessSection />

      {/* 8. Office Locations */}
      <OfficeLocationsSection />

      {/* 9. Frequently Asked Questions */}
      <FAQSection />

      {/* 10. Final CTA */}
      <FinalCtaSection />

      {/* 11. Final Contact Strip */}
      <FinalContactStrip />
    </>
  );
}
