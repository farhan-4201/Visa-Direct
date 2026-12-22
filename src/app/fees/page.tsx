import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "UK Immigration Fees & Our Fixed Fees | Visa Direct Immigration",
  description:
    "Overview of Home Office UK visa fees, Immigration Health Surcharge links, and Visa Direct Immigration fixed-fee consultation structure.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/fees/" },
};

export default function FeesPage() {
  return (
    <div className="bg-white text-slate-800 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl sm:text-4xl font-black text-[#072333]">
          UK Immigration Fees and Our Fixed Fees
        </h1>
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <strong>Unpublished Draft:</strong> [TODO: client to supply confirmed fixed-fee schedule,
          payment terms, and refund policy before publishing.]
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#072333]">Home Office Government Fees</h2>
          <p className="text-slate-600">
            UK visa application fees and the Immigration Health Surcharge (IHS) are set by the UK
            government and change periodically. Always check the official{" "}
            <a
              href="https://www.gov.uk/government/publications/visa-regulations-revised-table/home-office-immigration-and-nationality-fees"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0c4c6d] underline"
            >
              gov.uk Home Office immigration and nationality fees
            </a>{" "}
            page for current figures.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#072333]">Our Fixed-Fee Schedule</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-4 font-bold">Service</th>
                  <th className="p-4 font-bold">Our Fixed Fee</th>
                  <th className="p-4 font-bold">What Is Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-4">Initial Consultation</td>
                  <td className="p-4">[TODO: client to supply]</td>
                  <td className="p-4">Eligibility assessment and document checklist</td>
                </tr>
                <tr>
                  <td className="p-4">Family &amp; Spouse Visas</td>
                  <td className="p-4">[TODO: client to supply]</td>
                  <td className="p-4">Full application preparation, document review and submission</td>
                </tr>
                <tr>
                  <td className="p-4">Skilled Worker &amp; Sponsor Licence</td>
                  <td className="p-4">[TODO: client to supply]</td>
                  <td className="p-4">Sponsorship compliance, CoS and visa application support</td>
                </tr>
                <tr>
                  <td className="p-4">Indefinite Leave to Remain (ILR)</td>
                  <td className="p-4">[TODO: client to supply]</td>
                  <td className="p-4">Settlement eligibility check, absence calculation and filing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2 text-sm text-slate-600">
          <h2 className="text-xl font-bold text-[#072333]">Payment &amp; Refund Terms</h2>
          <p>[TODO: client to supply payment and refund terms.]</p>
          <p className="text-xs text-slate-500 pt-2">
            {SITE_CONFIG.disclaimer} Last reviewed: 2 December 2026.
          </p>
        </section>

        <div className="pt-4">
          <Link
            href="/appointment/"
            className="inline-flex px-6 py-3 rounded-xl bg-[#c68a4c] text-white font-bold hover:bg-[#b3773b]"
          >
            Book a Consultation — {SITE_CONFIG.phone}
          </Link>
        </div>
      </div>
    </div>
  );
}
