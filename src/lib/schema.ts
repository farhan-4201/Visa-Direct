import { SITE_CONFIG, getPublishedOffices } from "@/lib/site-config";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brand,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/favicon.png`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "IAA Registration Number",
      value: SITE_CONFIG.iaaNumber,
    },
  };
}

export function getLocalBusinessSchemas() {
  return getPublishedOffices().map((office) => ({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_CONFIG.brand} - ${office.city}`,
    legalName: SITE_CONFIG.legalName,
    url: `${SITE_CONFIG.url}/locations/${office.id}/`,
    telephone: office.phone,
    email: office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.fullAddress,
      addressLocality: office.city,
      addressCountry: "GB",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "IAA Registration Number",
      value: SITE_CONFIG.iaaNumber,
    },
  }));
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function getHomepageSchema() {
  const faqs: FaqItem[] = [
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

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: `${SITE_CONFIG.url}/`,
        name: SITE_CONFIG.brand,
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.legalName,
        url: `${SITE_CONFIG.url}/`,
        logo: `${SITE_CONFIG.url}/images/logo-dark.png`,
        email: SITE_CONFIG.email,
        telephone: "+443330040117",
        identifier: {
          "@type": "PropertyValue",
          name: "IAA Registration Number",
          value: SITE_CONFIG.iaaNumber,
        },
      },
      {
        "@type": "LegalService",
        "@id": `${SITE_CONFIG.url}/#ilford`,
        name: "Visa Direct Immigration - Ilford",
        url: `${SITE_CONFIG.url}/locations/ilford/`,
        telephone: "+443330040117",
        parentOrganization: { "@id": `${SITE_CONFIG.url}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "103 Cranbrook Road",
          addressLocality: "Ilford",
          postalCode: "IG1 4PU",
          addressCountry: "GB",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        areaServed: ["Ilford", "London", "United Kingdom"],
        knowsAbout: [
          "UK immigration",
          "Spouse visa",
          "Student visa",
          "Skilled Worker visa",
          "Sponsor licence",
          "Indefinite Leave to Remain",
          "British citizenship",
        ],
      },
      {
        "@type": "LegalService",
        "@id": `${SITE_CONFIG.url}/#bristol`,
        name: "Visa Direct Immigration - Bristol",
        url: `${SITE_CONFIG.url}/`,
        telephone: "+443330040117",
        parentOrganization: { "@id": `${SITE_CONFIG.url}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Park House, Business Center, 10 Park St",
          addressLocality: "Bristol",
          postalCode: "BS1 5HX",
          addressCountry: "GB",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        areaServed: ["Bristol", "United Kingdom"],
      },
      {
        "@type": "LegalService",
        "@id": `${SITE_CONFIG.url}/#birmingham`,
        name: "Visa Direct Immigration - Birmingham",
        url: `${SITE_CONFIG.url}/`,
        telephone: "+443330040117",
        parentOrganization: { "@id": `${SITE_CONFIG.url}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "66-68 Hagley Road",
          addressLocality: "Birmingham",
          postalCode: "B16 8PF",
          addressCountry: "GB",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        areaServed: ["Birmingham", "United Kingdom"],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: faqs.map((faq) => ({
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
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(params: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: params.url.startsWith("http") ? params.url : `${SITE_CONFIG.url}${params.url}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      "@type": "Person",
      name: params.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
  };
}
