import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Clock, ShieldCheck, Train, Car, Calendar, ExternalLink, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, getPublishedOffices } from "@/lib/site-config";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { PageHeader } from "@/components/ui/PageHeader";

export function generateStaticParams() {
  return getPublishedOffices().map((office) => ({
    office: office.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ office: string }>;
}): Promise<Metadata> {
  const { office: officeId } = await params;
  const office = SITE_CONFIG.offices.find((o) => o.id === officeId);
  if (!office) {
    return { title: "Office Not Found | Visa Direct Immigration" };
  }

  if (office.id === "birmingham") {
    return {
      title: "Immigration Advisers in Birmingham | Visa Direct Immigration",
      description: "Looking for immigration advice in Birmingham? Get expert UK visa guidance from Visa Direct Immigration. Visit our Edgbaston office or book online.",
      alternates: {
        canonical: "/locations/birmingham/",
      },
      robots: office.published ? { index: true, follow: true } : { index: false, follow: false },
    };
  }

  return {
    title: `Immigration Adviser in ${office.city} | Visa Direct Immigration`,
    description: `IAA-regulated UK immigration advisers in ${office.city} (Reg No. ${SITE_CONFIG.iaaNumber}). Visit ${office.fullAddress} to book a consultation.`,
    alternates: {
      canonical: `/locations/${office.id}/`,
    },
    robots: office.published ? { index: true, follow: true } : { index: false, follow: false },
  };
}

interface LocationPageCopy {
  introduction: string;
  directions: string;
  parking: string;
  servingHeading: string;
  servingDescription: string;
  communityIntroduction: string;
  employerIntroduction: string;
}

const LOCATION_PAGE_COPY: Record<string, LocationPageCopy> = {
  ilford: {
    introduction:
      "Immigration questions in Ilford are rarely simple. Families are often spread across more than one country, employers are recruiting from overseas, and long-term residents are working out how to secure their future in the UK. Visa Direct Immigration helps individuals, families and employers across Ilford, Redbridge and East London with clear, structured advice and carefully prepared applications.",
    directions:
      "Our office at 103 Cranbrook Road, Ilford, IG1 4PU is a short walk from Ilford Station on the Elizabeth line, with direct rail connections to Stratford, Liverpool Street, Tottenham Court Road and Paddington. Frequent local bus routes serve Cranbrook Road and Ilford town centre.",
    parking:
      "If you are travelling by car, public pay-and-display car parks are available nearby around Ilford town centre and the Exchange Ilford shopping centre. Please allow extra time during peak weekday hours.",
    servingHeading: "Serving Redbridge, Clayhall, Barkingside and Gants Hill",
    servingDescription:
      "Alongside clients in central Ilford, we assist families and businesses from across the London Borough of Redbridge, including Clayhall, Barkingside, Gants Hill, Seven Kings, Goodmayes, Newbury Park, Woodford and Wanstead. We are also accessible from neighbouring areas such as Barking, Dagenham, Romford and Forest Gate.",
    communityIntroduction:
      "Ilford and the wider borough of Redbridge are home to diverse communities. We help families reunite across borders, professionals moving to the UK for work, and long-term residents applying to settle or become British citizens.",
    employerIntroduction:
      "Healthcare providers, schools, retailers, restaurants, logistics firms and growing businesses across East London rely on overseas talent, and many need guidance on sponsor licence duties. Sponsorship rules change often, so we check current requirements before advising on any route.",
  },
  bristol: {
    introduction:
      "Immigration decisions can affect your family, work and long-term plans in the UK. Visa Direct Immigration provides individuals, families and employers in Bristol with clear, structured advice and carefully prepared applications.",
    directions:
      "Our Bristol office is at Park House, Business Center, 10 Park St, Bristol, BS1 5HX. Please check your preferred route and local travel information before setting off.",
    parking:
      "If you are travelling by car, check current city-centre parking options and allow extra time for your journey. Please tell us when booking if you need step-free access or another adjustment.",
    servingHeading: "Serving Bristol and the South West",
    servingDescription:
      "We welcome enquiries from individuals, families and employers in Bristol and surrounding communities. If travelling to the office is not convenient, video and telephone consultations are available to clients across the UK and overseas.",
    communityIntroduction:
      "Bristol is home to people with varied immigration needs, from families planning to reunite to professionals moving for work and long-term residents preparing to settle or apply for British citizenship.",
    employerIntroduction:
      "Employers in Bristol and the surrounding area may need help recruiting overseas workers and understanding sponsor licence duties. Sponsorship rules change often, so we check current requirements before advising on a route.",
  },
  birmingham: {
    introduction:
      "Birmingham is a city of universities, hospitals, factories, start-ups and close-knit family networks, and almost every one of them touches the immigration system at some point. A student needs to extend, a nurse is eyeing settlement, a restaurant owner wants to sponsor a chef, a husband is waiting for his wife’s visa. Visa Direct Immigration works with all of them from our office on Hagley Road.",
    directions:
      "Our Birmingham office is at 66-68 Hagley Road in Edgbaston. Five Ways station, on the Cross-City line, is the nearest rail stop, with regular services to Birmingham New Street. Hagley Road is also well served by buses from the city centre.",
    parking:
      "If you are travelling by car, check parking options near the office before travelling, as availability varies throughout the day. Please tell us when booking if you need step-free access or another adjustment.",
    servingHeading: "Serving Birmingham and the West Midlands",
    servingDescription:
      "We are well placed for people living and working in Edgbaston, Ladywood, Harborne, Selly Oak, Moseley, Sparkhill, Handsworth and the city centre, and for clients travelling in from Solihull, Smethwick, Sutton Coldfield, Wolverhampton, Walsall, Dudley and West Bromwich.",
    communityIntroduction:
      "Birmingham’s universities attract thousands of international students every year, and many of them want to build a life here after graduating. Around Edgbaston, Selly Oak and the city centre, we speak with students and recent graduates weighing up extensions, work visas and long-term plans.",
    employerIntroduction:
      "The city’s hospitals, engineering firms, logistics operators, hospitality businesses and the Jewellery Quarter’s workshops rely on skilled overseas staff. For employers, we explain sponsorship duties in plain terms. For employees, we explain what a job offer and sponsor licence mean for their route, rights and next steps.",
  },
};

const getOfficeFaqs = (city: string, address: string) => [
  {
    question: `Where is the Visa Direct Immigration ${city} office located?`,
    answer: `Our ${city} office is at ${address}.`,
  },
  {
    question: `Do I need an appointment to visit the ${city} office?`,
    answer:
      "Yes. Please book in advance by calling 0333 004 0117 or using our online booking page, so an IAA-regulated adviser is available to review your documents.",
  },
  {
    question: "Can I have a consultation online or by phone?",
    answer:
      "Yes. If you cannot visit in person, we offer video and telephone consultations, and we can tell you which documents to send in advance.",
  },
  {
    question: `What UK immigration services do you offer in ${city}?`,
    answer:
      "We advise individuals, families and employers on Spouse and Partner Visas, Skilled Worker Visas, Sponsor Licences, Indefinite Leave to Remain (ILR), British Citizenship, Student Visas, Visitor Visas and Fee Waiver applications.",
  },
  ...(city === "Birmingham"
    ? [
        {
          question: "How do I get to your office from Birmingham New Street?",
          answer:
            "Take a Cross-City line train from New Street to Five Ways station, then continue to 66-68 Hagley Road. Buses also run along Hagley Road from the city centre.",
        },
        {
          question: "Is the Hagley Road office open for walk-in visits?",
          answer:
            "Please book ahead. An appointment lets your adviser set aside enough time for your case and review your details before you arrive at our Edgbaston office.",
        },
        {
          question: "Can I see an adviser if I live in Solihull or Wolverhampton?",
          answer:
            "Yes. You are welcome at our Hagley Road office, or we can meet by video or phone. Clients across the West Midlands receive the same advice either way.",
        },
        {
          question: "Do you advise students studying in Birmingham?",
          answer:
            "Yes. We help students and graduates near Edgbaston, in the city centre and elsewhere in the West Midlands with Student Visa extensions, switching routes and staying on after graduation.",
        },
        {
          question: "Do you help Birmingham businesses with sponsor licences?",
          answer:
            "Yes. We assist West Midlands employers with Sponsor Licence applications, Certificates of Sponsorship and ongoing compliance duties.",
        },
        {
          question: "How do I book an appointment at the Birmingham office?",
          answer:
            "Call 0333 004 0117 or use our online booking form and choose Birmingham. Tell us briefly what you need and we will match you with the right adviser.",
        },
      ]
    : []),
];

const OFFICE_SERVICES = [
  {
    title: "Spouse and Partner Visas",
    href: "/services/spouse-visa/",
    description:
      "We help British citizens and settled residents bring a husband, wife or partner to the UK. Your adviser checks the relationship, financial and accommodation requirements and prepares the evidence.",
  },
  {
    title: "Skilled Worker Visas",
    href: "/services/skilled-worker-visa/",
    description:
      "If you have a job offer from a licensed UK sponsor, we guide you through the application from start to finish and check the salary and eligibility requirements for your role.",
  },
  {
    title: "Sponsor Licences",
    href: "/services/sponsor-license/",
    description:
      "We support employers with a Sponsor Licence application and ongoing compliance duties, so businesses can recruit and retain sponsored staff with confidence.",
  },
  {
    title: "Indefinite Leave to Remain (ILR)",
    href: "/services/indefinite-leave-to-remain/",
    description:
      "We check your qualifying period, absences from the UK and supporting documents before you apply, catching avoidable mistakes early.",
  },
  {
    title: "British Citizenship",
    href: "/services/british-citizenship/",
    description:
      "We confirm that you meet the residence and good character requirements, then prepare your naturalisation or registration application and evidence.",
  },
  {
    title: "Student Visas",
    href: "/services/uk-student-visa/",
    description:
      "We support international students and their dependants with first applications, extensions and changes of route.",
  },
  {
    title: "Visitor Visas",
    href: "/services/visitor-visa/",
    description:
      "We help family and friends apply to visit the UK, including applicants who have been refused before, with clear and well-supported evidence.",
  },
  {
    title: "Fee Waiver Applications",
    href: "/services/fee-waiver-applications/",
    description:
      "We assess whether you may qualify for a fee waiver and help you gather and present evidence of your financial situation.",
  },
];

const BIRMINGHAM_SPECIALIST_SERVICES = [
  {
    title: "Charity Worker Visa",
    href: "/services/charity-worker-visa/",
    description:
      "If you have an opportunity to undertake voluntary work with a UK charity, we guide you through sponsorship requirements, eligibility checks and supporting documentation.",
  },
  {
    title: "Creative Worker Visa",
    href: "/services/creative-worker-visa/",
    description:
      "Artists and performers may qualify for this temporary work route. We help with sponsorship, eligibility, required documents and application procedures.",
  },
  {
    title: "Seasonal Worker Visa",
    href: "/services/seasonal-worker-visa/",
    description:
      "We help applicants understand temporary agricultural or horticultural work requirements, including sponsorship, eligibility and supporting documents.",
  },
  {
    title: "Graduate Trainee Visa",
    href: "/services/graduate-trainee-visa/",
    description:
      "For overseas employees transferring to a UK branch as part of a structured graduate training programme, we explain sponsorship and role requirements.",
  },
  {
    title: "Minister of Religion Visa",
    href: "/services/minister-of-religion-visa/",
    description:
      "Religious leaders and eligible faith workers can get guidance on sponsorship arrangements, role eligibility and supporting evidence.",
  },
  {
    title: "Service Supplier Visa",
    href: "/services/service-supplier-visa/",
    description:
      "We explain trade agreement requirements, sponsorship arrangements and documents for eligible temporary service assignments.",
  },
  {
    title: "Global Business Mobility",
    href: "/services/global-business-mobility/",
    description:
      "Businesses expanding into the UK can get advice on transferring overseas employees through the relevant mobility categories.",
  },
  {
    title: "Global Talent Visa",
    href: "/services/global-talent-visa/",
    description:
      "Recognised professionals and individuals with exceptional talent or promise can get help with endorsement criteria and supporting evidence.",
  },
];

export default async function OfficeLocationPage({
  params,
}: {
  params: Promise<{ office: string }>;
}) {
  const { office: officeId } = await params;
  const office = SITE_CONFIG.offices.find((o) => o.id === officeId && o.active && o.published);
  if (!office) {
    notFound();
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: `${office.city} Office`, url: `/locations/${office.id}/` },
  ]);
  const locationCopy = LOCATION_PAGE_COPY[office.id] ?? {
    introduction: `Visa Direct Immigration helps individuals, families and employers in ${office.city} with clear, structured UK immigration advice and carefully prepared applications.`,
    directions: `Our ${office.city} office is at ${office.fullAddress}. Please check your preferred route and local travel information before setting off.`,
    parking: "If you are travelling by car, check current local parking options and allow extra time for your journey. Please tell us when booking if you need an access adjustment.",
    servingHeading: `Serving ${office.city} and surrounding areas`,
    servingDescription: `We welcome enquiries from individuals, families and employers in ${office.city} and nearby communities. Video and telephone consultations are available if travelling to the office is not convenient.`,
    communityIntroduction: `${office.city} is home to people with varied immigration needs, from families planning to reunite to professionals moving for work and long-term residents preparing to settle or apply for British citizenship.`,
    employerIntroduction: `Employers in ${office.city} and the surrounding area may need help recruiting overseas workers and understanding sponsor licence duties. We check current requirements before advising on a route.`,
  };
  const faqs = getOfficeFaqs(office.city, office.fullAddress);
  const faqSchema = getFaqSchema(faqs);
  const googleMapsQuery = encodeURIComponent(`${SITE_CONFIG.legalName} ${office.fullAddress}`);
  const mapEmbedQuery = encodeURIComponent(office.fullAddress);
  const otherOffices = SITE_CONFIG.offices.filter(
    (otherOffice) => otherOffice.published && otherOffice.id !== office.id,
  );

  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHeader
        title={
          office.id === "birmingham"
            ? "Immigration Adviser in Birmingham"
            : `Immigration Adviser in ${office.city} for Professional Visa Guidance and Support`
        }
        subtitle={
          office.id === "birmingham"
            ? "Regulated UK immigration advice from Visa Direct Immigration Limited, based on Hagley Road in Edgbaston, Birmingham. IAA Registration No. 202200058."
            : `IAA-regulated UK immigration advice (Reg No. ${SITE_CONFIG.iaaNumber}) from ${SITE_CONFIG.legalName} at ${office.fullAddress}.`
        }
        categoryBadge={`${office.city} Office`}
        breadcrumbs={[{ label: `${office.city} Office` }]}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-7 border border-slate-200 space-y-4 shadow-lg shadow-slate-200/50">
            <h2 className="text-xl font-bold text-[#072333]">{office.name}</h2>
            <p className="text-sm text-slate-700 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#c68a4c] shrink-0 mt-1" />
              <span>{office.fullAddress}</span>
            </p>
            <p className="text-sm text-slate-700 flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#c68a4c] shrink-0" />
              <a href={SITE_CONFIG.phoneHref} className="font-semibold text-[#0c4c6d]">
                {office.phone}
              </a>
            </p>
            <p className="text-sm text-slate-700 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#c68a4c] shrink-0 mt-1" />
              <span>{office.hours}</span>
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0c4c6d]" />
              <span>IAA Regulated — Registration No. {SITE_CONFIG.iaaNumber}</span>
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/appointment/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c68a4c] text-white text-sm font-bold hover:bg-[#b3773b] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </Link>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${googleMapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#072333] hover:bg-slate-100"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px]">
            <iframe
              title={`Visa Direct Immigration ${office.city} Office Map`}
              src={`https://www.google.com/maps?q=${mapEmbedQuery}&output=embed`}
              loading="lazy"
              className="w-full h-[300px] border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {office.id === "birmingham" ? (
          <div className="space-y-12">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#072333] mb-4">Clear, Honest Immigration Advice for Birmingham and the West Midlands</h2>
              <p className="text-lg leading-8 text-slate-700">
                Birmingham is a city of universities, hospitals, factories, start-ups and close-knit family networks, and almost every one of them touches the immigration system at some point. A student needs to extend, a nurse is eyeing settlement, a restaurant owner wants to sponsor a chef, a husband is waiting for his wife&apos;s visa. Visa Direct Immigration works with all of them from our office on Hagley Road.
              </p>
              <p className="mt-4 text-slate-700 leading-7">
                We keep the process simple. You meet an IAA-regulated adviser, explain your situation and leave knowing which route fits, what evidence you will need and how long the next steps are likely to take. Nothing is submitted until you have seen the plan and agreed to it.
              </p>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#072333] mb-6">Visa and Immigration Routes We Handle in Birmingham</h2>
              <p className="text-slate-700 mb-6">
                The UK immigration system offers different visa routes for work, study, business, family and other purposes. At Visa Direct Immigration, we provide guidance to individuals, professionals, entrepreneurs and organisations in Birmingham, helping them understand the requirements and prepare applications that reflect their circumstances.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["Charity Worker Visa", "/services/charity-worker-visa/", "If you have an opportunity to undertake voluntary work with a UK charity, this route may be suitable. We guide applicants through sponsorship requirements, eligibility checks and supporting documentation to help prepare a complete Charity Worker Visa application."],
                  ["Creative Worker Visa", "/services/creative-worker-visa/", "Artists, performers and other creative professionals may qualify for this temporary work route. We provide guidance on sponsorship, eligibility, required documents and application procedures, helping creative individuals understand what they need before coming to the UK."],
                  ["Seasonal Worker Visa", "/services/seasonal-worker-visa/", "Interested in temporary agricultural or horticultural work in the UK? We assist applicants in understanding the Seasonal Worker Visa requirements, including sponsorship, eligibility, documentation and application procedures."],
                  ["Graduate Trainee Visa", "/services/graduate-trainee-visa/", "For overseas employees transferring to a UK branch as part of a structured graduate training programme, the Graduate Trainee route provides a temporary work option. We help applicants understand the sponsorship conditions, role requirements and documentation involved."],
                  ["Minister of Religion Visa", "/services/minister-of-religion-visa/", "Religious leaders and eligible faith workers planning to take up a position with a UK religious organisation may qualify for this visa. We offer guidance on sponsorship arrangements, role eligibility and supporting evidence to help prepare your application."],
                  ["Service Supplier Visa", "/services/service-supplier-visa/", "Overseas professionals and employees working with eligible international service providers may be able to undertake temporary assignments in the UK. We explain the relevant trade agreement requirements, sponsorship arrangements and documents needed for this immigration route."],
                  ["Global Business Mobility Visa", "/services/global-business-mobility/", "Businesses expanding their operations into the UK may need to transfer overseas employees through a Global Business Mobility route. We advise on the relevant visa categories, sponsorship requirements and application preparation for eligible workers and businesses."],
                  ["Global Talent Visa", "/services/global-talent-visa/", "Recognised professionals and individuals with exceptional talent or promise in eligible fields may qualify for the Global Talent Visa. We help applicants understand endorsement criteria, prepare supporting evidence and navigate the application process."],
                ].map(([title, href, description]) => (
                  <article
                    key={title}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0c4c6d]/40 hover:shadow-xl"
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0c4c6d] to-[#c68a4c] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <h3 className="text-lg font-bold text-[#072333] mb-2">
                      <Link href={href} className="animated-underline font-bold text-[#0c4c6d] hover:text-[#c68a4c]">
                        {title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-6 text-slate-600">{description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#072333] mb-4">Not Sure Which Visa You Need? Start Here</h2>
              <p className="text-slate-700 mb-4">A few common starting points among our Birmingham clients:</p>
              <ul className="space-y-3 text-slate-700">
                {[
                  "You are a student nearing the end of your course and want to stay and work: we look at graduate and skilled work routes.",
                  "Your partner lives overseas and you live in Birmingham: a Spouse or Partner Visa may be the right way forward.",
                  "Your visa will run out in the next few months: we check whether to extend, switch or settle.",
                  "You own a business in the West Midlands and need skilled staff from abroad: a Sponsor Licence is the first step.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#c68a4c] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-slate-700">After a short conversation, your adviser will tell you plainly where you stand.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#072333] mb-5">From First Call to Submitted Application</h2>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none text-slate-700">
                {[
                  ["Make contact.", "Phone us or use the online form, and give us a short outline of what you need."],
                  ["Come in or log on.", "Meet your adviser on Hagley Road, by video or by phone, and talk through your documents."],
                  ["Agree the plan.", "We set out the route, the evidence, the timescale and the cost before anything else happens."],
                  ["We prepare and file.", "Your application is built, checked against current rules and submitted, and we keep you updated."],
                ].map(([title, description], index) => (
                  <li key={title} className="rounded-xl border border-[#0c4c6d]/15 bg-[#072333] p-5 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0c4c6d]">
                    <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#c68a4c] text-sm font-bold">{index + 1}</span>
                    <p><strong className="text-[#e7b77e]">{title}</strong> {description}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#072333] mb-4">Paperwork Checklist for Your Visit</h2>
              <p className="text-slate-700 mb-4">Bring what you can; we will help you find the rest.</p>
              <ul className="space-y-2 text-slate-700">
                {[
                  "A valid passport and any older passports",
                  "Your current visa or eVisa share code, if you have one",
                  "Letters or emails from the Home Office",
                  "Proof of address, plus ID for family members applying with you",
                  "Route-specific papers such as contracts, payslips, bank statements or relationship evidence",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#c68a4c] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[#072333] mb-4">Finding Us on Hagley Road</h2>
                <p className="text-slate-700 leading-7">Our Birmingham office is at 66-68 Hagley Road in Edgbaston, on one of the city&apos;s main roads running out from Five Ways towards Harborne.</p>
                <p className="mt-4 text-slate-700 leading-7">Five Ways station, on the Cross-City line, is the nearest rail stop, with regular services to Birmingham New Street. Hagley Road is also well served by buses from the city centre.</p>
                <p className="mt-4 text-slate-700 leading-7">Drivers should check parking options near the office before travelling, as availability varies throughout the day.</p>
                <p className="mt-4 text-slate-700 leading-7">If you need step-free access, tell us when booking so we can arrange things around you.</p>
              </div>
              <div className="rounded-2xl border border-[#0c4c6d]/20 bg-gradient-to-br from-[#072333] to-[#0c4c6d] p-6 sm:p-8 text-white">
                <h2 className="text-2xl font-bold text-white mb-4">Helping Clients Across Birmingham and the Wider West Midlands</h2>
                <p className="text-slate-100 leading-7">We are well placed for people living and working in Edgbaston, Ladywood, Harborne, Selly Oak, Moseley, Sparkhill, Handsworth and the city centre, and for clients travelling in from Solihull, Smethwick, Sutton Coldfield, Wolverhampton, Walsall, Dudley and West Bromwich.</p>
                <p className="mt-4 text-slate-100 leading-7">Prefer not to travel? Video and phone appointments give you the same advice from your own sofa, whether you are elsewhere in the West Midlands or abroad.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#072333] mb-4">Birmingham&apos;s Students, Professionals and Families</h2>
              <p className="text-slate-700 leading-7">Birmingham&apos;s universities attract thousands of international students every year, and many of them want to build a life here after graduating. Around Edgbaston, Selly Oak and the city centre, we speak with students and recent graduates weighing up extensions, work visas and long-term plans.</p>
              <p className="mt-4 text-slate-700 leading-7">The city&apos;s hospitals, engineering firms, logistics operators, hospitality businesses and the Jewellery Quarter&apos;s workshops also rely on skilled overseas staff. For employers, we explain sponsorship duties in plain terms. For employees, we explain what a job offer means for your own immigration position. Sponsorship rules move quickly, so we check the current position before advising.</p>
              <p className="mt-4 text-slate-700 leading-7">Families are at the centre of much of our work. A husband and wife separated by borders, parents joining adult children, or a long-term resident finally ready to settle: each situation deserves a plan that looks beyond the next application to the one after it.</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#072333] mb-5">What You Can Expect When You Work With Us</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
                {[
                  ["Regulated adviser.", "Visa Direct Immigration Limited is regulated by the Immigration Advice Authority (IAA), Registration No. 202200058."],
                  ["Costs explained upfront.", "No surprises about what advice and preparation will cost."],
                  ["Realistic opinions.", "If your case has weaknesses, we say so, then explain how to address them."],
                  ["Applications checked twice.", "Each submission is reviewed against current Home Office rules and guidance."],
                  ["Well reviewed.", "Over 100 five-star Google reviews."],
                ].map(([title, description]) => (
                  <li key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <CheckCircle2 className="mb-2 h-5 w-5 text-[#c68a4c]" />
                    <strong className="text-[#072333]">{title}</strong> {description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="-mx-4 sm:-mx-6 lg:-mx-8">
              <h2 className="text-2xl font-bold text-[#072333] mb-4">Client Feedback</h2>
              <GoogleReviewsSection />
            </div>
          </div>
        ) : (
          <div className="space-y-12">
          <div className="prose prose-slate max-w-none">
            <p className="text-lg leading-8">{locationCopy.introduction}</p>
            <p>
              Every case starts with a consultation with an IAA-regulated adviser. We review your documents, explain the options available and give you an honest view of how strong your application is before you pay any Home Office fees. We then prepare and check the application before submission, so errors and missing evidence are caught early.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#072333] mb-6">
              Immigration Services Available in {office.city}
            </h2>
            <p className="text-slate-700 mb-6">
              Our advisers deal with the full range of UK immigration routes. The most common are:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OFFICE_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0c4c6d]/40 hover:bg-[#f4f8fa] hover:shadow-xl focus-within:-translate-y-1 focus-within:border-[#0c4c6d]/40 focus-within:bg-[#f4f8fa] focus-within:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0c4c6d] to-[#c68a4c] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none" />
                  <h3 className="text-lg font-bold text-[#072333] mb-2">
                    <Link href={service.href} className="animated-underline text-[#0c4c6d] hover:text-[#c68a4c]">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">{service.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-[#072333] mb-4">Which Route is Right for You?</h2>
            <p className="text-slate-700 mb-4">
              Not sure where to start? These are some of the situations we help with in {office.city}:
            </p>
            <ul className="space-y-3">
              {[
                "Your partner is overseas and you are a British citizen or settled in the UK: a Spouse or Partner Visa may apply.",
                "You have a job offer from a UK employer: a Skilled Worker Visa may be the right route.",
                "You have lived in the UK for several years on a visa: you may be approaching Indefinite Leave to Remain.",
                "You run a business and want to hire from overseas: you will need a Sponsor Licence first.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#c68a4c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-slate-700">Your adviser will confirm which route fits your circumstances.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#072333] mb-5">How Your Consultation Works</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none">
              {[
                ["Book", "Call 0333 004 0117 or book online and tell us briefly about your situation, so the right adviser is ready for you."],
                ["Review", "Bring your passport, current visa or eVisa details and any Home Office letters. We go through everything with you."],
                ["Advice", "Your adviser explains your options, the evidence required, likely timescales and costs in plain language."],
                ["Application", "We prepare, check and submit your application, and keep you informed until a decision is made."],
              ].map(([title, description], index) => (
                <li
                  key={title}
                  className="rounded-xl border border-[#0c4c6d] bg-[#072333] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#0c4c6d] hover:shadow-xl"
                >
                  <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#c68a4c] text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <strong className="text-[#e7b77e]">{title}.</strong>{" "}
                    <span className="text-sm text-white/90">{description}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#072333] mb-4">What to Bring to Your Appointment</h2>
              <p className="text-slate-700 mb-4">
                Having the right paperwork makes your first meeting far more useful. Where you have them, please bring:
              </p>
              <ul className="space-y-2 text-slate-700">
                {[
                  "Your passport or travel document, and any previous passports",
                  "Your current visa, BRP or eVisa share code",
                  "Home Office letters, refusal notices or other correspondence",
                  "Proof of address and identification for family members involved",
                  "Evidence for your route, such as job offers, payslips, bank statements or relationship evidence",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#c68a4c] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-slate-600 text-sm">
                Don&apos;t worry if you do not have everything. Your adviser will tell you what is still needed.
              </p>
            </div>

            <div className="rounded-2xl border border-[#0c4c6d]/20 bg-gradient-to-br from-[#072333] to-[#0c4c6d] p-6 sm:p-8 text-white">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Train className="w-5 h-5 text-[#c68a4c]" />
                How to Reach Our {office.city} Office
              </h2>
              <p className="text-slate-100 leading-7">
                {locationCopy.directions}
              </p>
              <p className="mt-4 text-slate-100 leading-7 flex items-start gap-2">
                <Car className="w-5 h-5 text-[#c68a4c] shrink-0 mt-1" />
                <span>{locationCopy.parking}</span>
              </p>
              <p className="mt-4 text-slate-100">
                If you need step-free access or another adjustment for your appointment, please tell us when you book so we can make suitable arrangements.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#072333] mb-4">
              {locationCopy.servingHeading}
            </h2>
            <p className="text-slate-700 leading-7">
              {locationCopy.servingDescription}
            </p>
            <p className="mt-4 text-slate-700 leading-7">
              If travelling in person is not convenient, we also offer video and telephone consultations, so you can get advice from home, wherever you are in the UK or overseas.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#072333] mb-4">
              Immigration Advice for {office.city}&apos;s Communities
            </h2>
            <p className="text-slate-700 leading-7">
              {locationCopy.communityIntroduction}
            </p>
            <p className="mt-4 text-slate-700 leading-7">
              For many families the journey runs through several stages: a partner or family visa first, extensions along the way, then Indefinite Leave to Remain and eventually British citizenship. We plan with you at each stage, so that each application supports the next one rather than creating problems later.
            </p>
            <p className="mt-4 text-slate-700 leading-7">
              {locationCopy.employerIntroduction}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#072333] mb-5">
              Why Clients Choose Visa Direct Immigration in {office.city}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                ["Regulated advice", "Visa Direct Immigration Limited is regulated by the Immigration Advice Authority (IAA), Registration No. 202200058."],
                ["Fixed-fee consultations", "You know what advice will cost before you book."],
                ["Honest assessments", "We tell you where your case is strong, where it is weak and what can be done about it."],
                ["Strict Home Office compliance", "Applications are checked against current rules and guidance before submission."],
              ].map(([title, description]) => (
                <li key={title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CheckCircle2 className="w-5 h-5 text-[#c68a4c] shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">
                    <strong className="text-[#072333]">{title}.</strong> {description}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              Proven reputation. Over 100 five-star Google reviews.
            </p>
          </div>
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <h2 className="sr-only">Client Feedback</h2>
            <GoogleReviewsSection />
          </div>
          </div>
        )}

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#072333]">
            {office.id === "birmingham" ? "Birmingham Questions Answered" : `${office.city} Office FAQs`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0c4c6d]/30 hover:shadow-lg"
              >
                <h3 className="font-bold text-[#072333] mb-2">{faq.question}</h3>
                <p className="text-sm leading-6 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {office.id === "birmingham" ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#072333] mb-3">Visit Our Other Offices</h2>
            <p className="text-slate-700">
              We also see clients at our{" "}
              <Link href="/locations/ilford/" className="text-[#0c4c6d] underline font-semibold">
                Ilford office on Cranbrook Road
              </Link>{" "}
              and our{" "}
              <Link href="/locations/bristol/" className="text-[#0c4c6d] underline font-semibold">
                Bristol office at Park House, 10 Park Street
              </Link>
              . All offices are listed on our{" "}
              <Link href="/contact/" className="text-[#0c4c6d] underline font-semibold">
                Contact page
              </Link>
              .
            </p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-[#072333] mb-3">Our Other Offices</h2>
            <p className="text-slate-700">
              Visa Direct Immigration also advises from our{" "}
              {otherOffices.map((otherOffice, index) => (
                <span key={otherOffice.id}>
                  {index > 0 && (index === otherOffices.length - 1 ? " and " : ", ")}
                  <Link
                    href={`/locations/${otherOffice.id}/`}
                    className="text-[#0c4c6d] underline font-semibold"
                  >
                    {otherOffice.city} office
                  </Link>{" "}
                  at {otherOffice.fullAddress}
                </span>
              ))}
              . You can find all our offices on our{" "}
              <Link href="/contact/" className="text-[#0c4c6d] underline font-semibold">
                Contact page
              </Link>
              .
            </p>
          </div>
        )}

        <div className="bg-[#072333] text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-1">
              {office.id === "birmingham"
                ? "Speak to Our Birmingham Team"
                : `Book a Consultation at Our ${office.city} Office`}
            </h2>
            <p className="text-sm text-slate-300">
              {office.id === "birmingham" ? (
                <>
                  Call 0333 004 0117 or book online to arrange your appointment. Visa Direct Immigration Limited is regulated by the Immigration Advice Authority (IAA), Registration No. 202200058. No adviser can guarantee the outcome of a Home Office application.
                </>
              ) : (
                <>
                  Call us on{" "}
                  <a href={SITE_CONFIG.phoneHref} className="underline font-semibold text-white">
                    {SITE_CONFIG.phone}
                  </a>{" "}
                  or book online. {SITE_CONFIG.disclaimer}
                </>
              )}
            </p>
          </div>
          <Link
            href="/appointment/"
            className="shrink-0 px-6 py-3 rounded-xl bg-[#c68a4c] text-white font-bold hover:bg-[#b3773b] transition-colors"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}
