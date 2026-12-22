import React from "react";
import { FileText, HelpCircle, ChevronDown, Lightbulb, ShieldCheck } from "lucide-react";

export function FAQSection() {
  const faqs = [
    {
      question: "What UK immigration services do you offer?",
      answer:
        "We advise on spouse, partner, civil partnership, parent, visitor, student and Graduate visas, plus Ancestry visas, settlement, Indefinite Leave to Remain, British citizenship and fee waivers. For employers, we handle sponsor licences, sponsor licence audits, Skilled Worker and Global Business Mobility visas.",
    },
    {
      question: "Where are your offices?",
      answer:
        "We have offices in Ilford, Bristol and Birmingham, and we also offer video and phone consultations to clients anywhere in the UK.",
    },
    {
      question: "Are you regulated to give immigration advice?",
      answer:
        "Yes. We are regulated by the Immigration Advice Authority (IAA), registration number 202200058. You can check our registration on the IAA public register.",
    },
    {
      question: "Can you guarantee my visa will be approved?",
      answer:
        "No. No adviser can guarantee a Home Office decision. We assess your circumstances, explain the requirements and help you prepare a complete application.",
    },
    {
      question: "How do I book a consultation?",
      answer:
        "Use our online booking form, call 0333 004 0117 (Mon-Sat, 9am-6pm) or email info@visadirectimmigration.com. Tell us which visa you are considering and we will confirm your options and next steps.",
    },
    {
      question: "What documents will I need?",
      answer:
        "It depends on your route. Typical examples are identity documents, financial evidence, relationship records, accommodation details and English language proof. After your consultation we give you a checklist for your case.",
    },
    {
      question: "Do you help employers as well as individuals?",
      answer:
        "Yes. We help UK businesses apply for and maintain a sponsor licence, audit their sponsorship systems and plan Skilled Worker and Global Business Mobility applications.",
    },
  ];

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c68a4c] block mb-3">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072333] tracking-tight">
            Frequently Asked Questions About UK Immigration
          </h2>
          <div className="accent-rule mx-auto mt-4 mb-6" />
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition-all hover:border-[#0c4c6d]/30"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f4f8fa] flex items-center justify-center text-[#0c4c6d]">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-[#072333]">{faq.question}</span>
                </div>
                <ChevronDown className="w-5 h-5 text-[#c68a4c] transform transition-transform duration-300" />
              </button>
              <div className="px-6 pb-5 pl-20 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60">
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
