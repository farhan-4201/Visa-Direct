import React from "react";
import { Users, Globe, Award, Calendar } from "lucide-react";
import { getEvidencedClaims } from "@/lib/site-config";

const ICON_MAP: Record<string, React.ReactNode> = {
  years: <Calendar className="w-8 h-8 text-[#c68a4c]" />,
  clients: <Users className="w-8 h-8 text-[#c68a4c]" />,
  approvals: <Award className="w-8 h-8 text-[#c68a4c]" />,
  countries: <Globe className="w-8 h-8 text-[#c68a4c]" />,
};

export function StatsBannerSection() {
  const evidencedClaims = getEvidencedClaims().filter((c) => c.key !== "fixedFee");

  if (evidencedClaims.length === 0) {
    return null;
  }

  return (
    <section className="bg-gradient-to-r from-[#072333] via-[#0c4c6d] to-[#072333] py-16 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {evidencedClaims.map((stat) => (
            <div
              key={stat.key}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#c68a4c]/40 transition-colors"
            >
              <div className="flex justify-center mb-4">
                {ICON_MAP[stat.key] ?? <Award className="w-8 h-8 text-[#c68a4c]" />}
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base font-bold text-[#e5b37e] mb-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
