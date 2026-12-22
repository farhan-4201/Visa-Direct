import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Visa Direct Immigration",
  description:
    "How Visa Direct Immigration Limited collects, uses, stores and protects your personal data and immigration documents under UK GDPR.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-slate-800 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-black text-[#072333]">Privacy Policy</h1>
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <strong>[TODO: legal review]</strong> — This privacy policy template should be reviewed
          and approved by {SITE_CONFIG.legalName} before final sign-off.
        </p>

        <p className="text-sm text-slate-500">Last reviewed: 2 December 2026</p>

        <section className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-[#072333]">1. Who We Are</h2>
          <p>
            {SITE_CONFIG.legalName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is a
            UK immigration advisory firm regulated by the Immigration Advice Authority (IAA),
            Registration No. {SITE_CONFIG.iaaNumber}. You can contact us at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0c4c6d] underline">
              {SITE_CONFIG.email}
            </a>{" "}
            or by calling {SITE_CONFIG.phone}.
          </p>

          <h2 className="text-xl font-bold text-[#072333]">2. Data We Collect</h2>
          <p>
            When you submit an enquiry, book an appointment, or instruct us on an immigration
            matter, we collect your name, contact details, immigration history, and supporting
            documents you choose to share with us.
          </p>

          <h2 className="text-xl font-bold text-[#072333]">3. Document Uploads &amp; Storage</h2>
          <p>
            Any identity, financial, or supporting documents you provide are used solely to assess
            your eligibility and prepare your UK immigration application. Access is restricted to
            authorised personnel, and documents are not made publicly accessible.
          </p>

          <h2 className="text-xl font-bold text-[#072333]">4. Your Rights</h2>
          <p>
            Under UK GDPR and the Data Protection Act 2018, you have the right to access, correct,
            or request deletion of your personal data. Contact{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0c4c6d] underline">
              {SITE_CONFIG.email}
            </a>{" "}
            for any data protection enquiries.
          </p>
        </section>

        <div className="pt-4">
          <Link href="/contact/" className="text-[#0c4c6d] font-semibold underline">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
