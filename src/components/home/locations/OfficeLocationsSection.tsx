import React from "react";
import Link from "next/link";
import { Phone, MapPin, Calendar, ShieldCheck, ArrowRight } from "lucide-react";
import { getActiveOffices, SITE_CONFIG } from "@/lib/site-config";

export function OfficeLocationsSection() {
  const activeOffices = getActiveOffices();

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/60" id="locations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c68a4c] block mb-3">
            Our Office Locations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072333] tracking-tight">
            UK Immigration Advice Across Our Offices
          </h2>
          <div className="accent-rule mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            We provide IAA-regulated UK immigration advice (Reg No. {SITE_CONFIG.iaaNumber}) from
            our offices and via video or telephone consultations nationwide. Contact us to arrange
            an appointment at the location most convenient for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeOffices.map((office) => (
            <div
              key={office.id}
              className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-[#072333]">{office.name}</h3>
                  {office.primary && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0c4c6d]/10 text-[#0c4c6d]">
                      Primary
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 flex items-start gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-[#c68a4c] shrink-0 mt-0.5" />
                  <span>{office.fullAddress}</span>
                </p>
                <p className="text-sm text-slate-600 flex items-center gap-2 mb-3">
                  <Phone className="w-4 h-4 text-[#c68a4c] shrink-0" />
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-[#0c4c6d] font-medium">
                    {office.phone}
                  </a>
                </p>
                <p className="text-xs text-slate-500 mb-4">{office.hours}</p>
              </div>
              {office.published && (
                <Link
                  href={`/locations/${office.id}/`}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#0c4c6d] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#c68a4c] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c68a4c] mt-2"
                >
                  <span>View {office.city} office details</span>
                  <ArrowRight className="w-4 h-4 text-[#e7b77e] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-[#072333] mb-2">When You Contact Us</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you need help with a family visa, student visa, visitor visa, sponsor
                licence or settlement application, we will assess your circumstances and explain
                your options clearly.
              </p>
            </div>
            <div className="lg:w-1/2 lg:pl-8 flex flex-col sm:flex-row items-start gap-4">
              <Link
                href="/appointment/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#c68a4c] text-white font-bold shadow-lg hover:bg-[#b3773b] transition-all hover:shadow-xl"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
              </Link>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#0c4c6d]" />
                <span>IAA Regulated (No. {SITE_CONFIG.iaaNumber})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
