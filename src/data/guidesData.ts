export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  category: "Employers" | "Settlement" | "Regulation" | "Work Visas";
  lastReviewed: string;
  published: boolean;
  summary: string;
  sections: { heading: string; body: string }[];
  govUkLinks: { label: string; url: string }[];
}

export const GUIDES_DATA: GuideArticle[] = [
  {
    slug: "sponsor-licence-deadline-31-december-2026",
    title: "Sponsor Licence: What Employers Must Do Before 31 December 2026",
    description:
      "Guidance for UK employers on Sponsor Licence compliance, Certificate of Sponsorship timing, and salary threshold checks before 31 December 2026.",
    category: "Employers",
    lastReviewed: "2 December 2026",
    published: false,
    summary:
      "[TODO: verify on gov.uk] Key actions for UK Sponsor Licence holders regarding expiring Immigration Salary List entries, Certificate of Sponsorship (CoS) timing, and Autumn Budget salary threshold updates.",
    sections: [
      {
        heading: "Overview for UK Sponsors",
        body: "Employers holding a UK Sponsor Licence must regularly review Home Office guidance on salary thresholds, eligible occupation codes, and Certificate of Sponsorship (CoS) allocation deadlines. [TODO: verify exact 31 December 2026 transitional rules and Autumn Budget figures on gov.uk]",
      },
      {
        heading: "Certificate of Sponsorship (CoS) Timing",
        body: "Ensure Defined and Undefined CoS requests are submitted well ahead of any rule-change cut-off dates. Check the Sponsorship Management System (SMS) for your current allocation.",
      },
    ],
    govUkLinks: [
      {
        label: "UK visa sponsorship for employers (gov.uk)",
        url: "https://www.gov.uk/uk-visa-sponsorship-employers",
      },
    ],
  },
  {
    slug: "earned-settlement-ilr-november-2026-changes",
    title: "Earned Settlement and ILR: What the November 2026 Changes Mean",
    description:
      "Understand what is confirmed for Indefinite Leave to Remain (ILR) and earned settlement rules, and what 5-year-route applicants should do now.",
    category: "Settlement",
    lastReviewed: "2 December 2026",
    published: false,
    summary:
      "[TODO: verify on gov.uk] Summary of confirmed vs unconfirmed November 2026 settlement and ILR proposals, and practical steps for 5-year-route applicants.",
    sections: [
      {
        heading: "What Is Confirmed vs Unconfirmed",
        body: "[TODO: verify on gov.uk] Any unconfirmed proposals must be treated as subject to Parliamentary and Home Office Statement of Changes confirmation.",
      },
    ],
    govUkLinks: [
      {
        label: "Check if you can get indefinite leave to remain (gov.uk)",
        url: "https://www.gov.uk/indefinite-leave-to-remain",
      },
    ],
  },
  {
    slug: "how-to-check-immigration-adviser-regulated-uk",
    title: "How to Check an Immigration Adviser Is Regulated in the UK",
    description:
      "Learn how to verify an immigration adviser on the IAA register, understand advice levels, and check Visa Direct Immigration Limited (Reg No. 202200058).",
    category: "Regulation",
    lastReviewed: "2 December 2026",
    published: true,
    summary:
      "In the UK, anyone providing immigration advice or services must be regulated by the Immigration Advice Authority (IAA) or an approved legal regulator such as the SRA.",
    sections: [
      {
        heading: "Checking the IAA Register",
        body: "You can verify any regulated immigration adviser on the official gov.uk IAA adviser finder. Visa Direct Immigration Limited is regulated by the IAA under Registration Number 202200058.",
      },
      {
        heading: "Understanding IAA Levels of Advice",
        body: "IAA advisers are regulated at Level 1 (initial advice and straightforward applications), Level 2 (casework and complex applications), or Level 3 (advocacy and appeals).",
      },
      {
        heading: "Warning Signs to Watch For",
        body: "Avoid anyone who guarantees a visa outcome, asks you to sign blank forms, or refuses to provide their IAA registration number.",
      },
    ],
    govUkLinks: [
      {
        label: "Find an immigration adviser (gov.uk)",
        url: "https://www.gov.uk/find-an-immigration-adviser",
      },
    ],
  },
  {
    slug: "immigration-adviser-or-solicitor-which-do-you-need",
    title: "Immigration Adviser or Solicitor: Which Do You Need?",
    description:
      "A clear comparison of IAA-regulated immigration advisers and immigration solicitors in the UK, including scope of work, appeals, and how to decide.",
    category: "Regulation",
    lastReviewed: "2 December 2026",
    published: true,
    summary:
      "Both IAA-regulated immigration advisers and SRA-regulated solicitors can prepare UK visa applications. Knowing when you need each helps you choose the right support.",
    sections: [
      {
        heading: "What an IAA-Regulated Immigration Adviser Can Do",
        body: "IAA-regulated advisers specialise exclusively in UK immigration and nationality law, preparing visa, family, work, settlement and citizenship applications within their regulated level.",
      },
      {
        heading: "When a Solicitor May Be Required",
        body: "For judicial reviews in the Upper Tribunal or High Court, or complex multi-jurisdictional litigation, you will generally need a solicitor or barrister.",
      },
    ],
    govUkLinks: [
      {
        label: "Find an immigration adviser (gov.uk)",
        url: "https://www.gov.uk/find-an-immigration-adviser",
      },
    ],
  },
  {
    slug: "seasonal-worker-visa-explained",
    title: "Seasonal Worker Visa Explained",
    description:
      "How the UK Seasonal Worker visa works through approved scheme operators, eligibility basics, and how employers can explore long-term sponsorship.",
    category: "Work Visas",
    lastReviewed: "2 December 2026",
    published: true,
    summary:
      "The Seasonal Worker visa allows overseas workers to come to the UK for short-term horticulture or poultry work through Home Office-approved scheme operators.",
    sections: [
      {
        heading: "How the Route Works",
        body: "Applicants must have a Certificate of Sponsorship from an approved scheme operator. You cannot apply directly without a scheme operator sponsor.",
      },
      {
        heading: "How We Can Help Employers",
        body: "While we do not act as a scheme operator, we advise UK employers on long-term Sponsor Licence applications and Skilled Worker recruitment.",
      },
    ],
    govUkLinks: [
      {
        label: "Seasonal Worker visa (gov.uk)",
        url: "https://www.gov.uk/seasonal-worker-visa",
      },
    ],
  },
];

export function getPublishedGuides(): GuideArticle[] {
  return GUIDES_DATA.filter((g) => g.published);
}
