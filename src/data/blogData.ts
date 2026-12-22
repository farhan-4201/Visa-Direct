interface BlogPostFields {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  tags: string[];
  featuredImagePlaceholderText: string;
}

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "linkedParagraph"; before: string; label: string; href: string; after?: string }
  | { type: "callout"; label?: string; text: string }
  | { type: "faq"; items: { question: string; answer: string }[] };

export interface PublishedBlogPost extends BlogPostFields {
  published: true;
  seoTitle: string;
  metaDescription: string;
  mainKeyword: string;
  publishedAt: string;
  lastModified: string;
  heroImage: string;
  heroImageAlt: string;
  contentBlocks: BlogContentBlock[];
}

interface ArchivedBlogPost extends BlogPostFields {
  published: false;
  content: string[];
}

export type BlogPost = PublishedBlogPost | ArchivedBlogPost;

export const blogPosts: BlogPost[] = [
  {
    id: "post-uk-sponsor-licence-requirements",
    slug: "uk-sponsor-licence-requirements",
    published: true,
    title: "UK Sponsor Licence Requirements for Employers: What You Must Meet",
    category: "Sponsor Licence",
    date: "December 22, 2026",
    excerpt:
      "Learn UK sponsor licence requirements for employers in 2027, including eligibility, documents, salary rules and ongoing compliance duties.",
    seoTitle: "UK Sponsor Licence Requirements for Employers in 2027",
    metaDescription:
      "Learn UK sponsor licence requirements for employers in 2027, including eligibility, documents, salary rules and ongoing compliance duties.",
    mainKeyword: "sponsor licence requirements UK",
    publishedAt: "2026-12-22",
    lastModified: "2026-12-22",
    heroImage:
      "/images/UK Sponsor Licence Requirements for Employers What You Must Meet.webp",
    heroImageAlt:
      "UK Sponsor Licence Requirements for Employers: What You Must Meet",
    featuredImagePlaceholderText: "UK sponsor licence requirements for employers",
    tags: ["Sponsor Licence", "UK Employers", "Skilled Worker", "Compliance"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "Hiring workers from overseas can help UK businesses access skills and experience that may be difficult to find locally. However, employers must meet specific Home Office requirements before they can legally sponsor eligible workers. Obtaining a UK sponsor licence involves more than registering a company and completing an application. Businesses must demonstrate that they are genuine, have suitable management arrangements, can offer eligible jobs and have reliable HR systems.",
      },
      {
        type: "paragraph",
        text: "To obtain a UK sponsor licence, an employer must be a genuine and eligible UK organisation, appoint suitable Key Personnel, provide the required supporting documents, offer genuine eligible roles and demonstrate effective HR systems. Employers must also understand and maintain their sponsorship duties after approval.",
      },
      { type: "heading", level: 2, text: "What are the Sponsor Licence Requirements in the UK?" },
      {
        type: "paragraph",
        text: "A sponsor licence allows an approved UK organisation to sponsor eligible overseas workers under specific immigration routes. Employers generally need a licence to employ workers from outside the UK who require sponsorship, although certain individuals, including Irish citizens and people with settled status, do not need it.",
      },
      {
        type: "paragraph",
        text: "The main UK sponsor licence requirements fall into three areas:",
      },
      {
        type: "list",
        items: [
          "Organisation requirements: Your business must be genuine, lawfully operating and suitable to hold a licence.",
          "Job and worker requirements: The position must qualify under the relevant immigration route, and the worker must meet its eligibility conditions.",
          "Ongoing sponsorship duties: You must monitor sponsored employees, maintain records and report relevant changes to UK Visas and Immigration (UKVI).",
        ],
      },
      {
        type: "paragraph",
        text: "Having a sponsor licence does not automatically make every overseas applicant eligible. Each sponsored worker must independently satisfy the requirements of their visa route.",
      },
      { type: "heading", level: 2, text: "Requirements for Your Organisation" },
      { type: "heading", level: 3, text: "A Genuine and Lawfully Trading UK Business" },
      {
        type: "paragraph",
        text: "Your organisation must have a genuine operating or trading presence in the UK. The Home Office expects evidence that your business provides real goods or services and operates for a legitimate commercial or organisational purpose.",
      },
      {
        type: "paragraph",
        text: "A company registration certificate alone is not enough to establish eligibility. UKVI may examine your business activities, customer relationships, financial transactions, premises and trading history.",
      },
      {
        type: "paragraph",
        text: "For example, a business with genuine customer contracts, invoices, bank transactions and operational records can demonstrate commercial activity. In contrast, a company with no real customers or one mainly transferring money between connected businesses may struggle to satisfy the requirements.",
      },
      {
        type: "paragraph",
        text: "The Home Office may also refuse an application where trading activity appears artificial or has been created primarily to obtain a sponsor licence.",
      },
      { type: "heading", level: 3, text: "Suitability and Previous Compliance" },
      {
        type: "paragraph",
        text: "UKVI assesses whether your organisation and the people responsible for managing sponsorship are suitable. Relevant issues include:",
      },
      {
        type: "list",
        items: [
          "Unspent convictions for immigration offences, fraud, money laundering and other specified crimes.",
          "Previous sponsor licence refusals, suspensions or revocations.",
          "Immigration penalties and breaches of sponsorship rules.",
          "Failure to meet tax or other legal obligations.",
          "Unsuitable conduct by owners, directors or proposed Key Personnel.",
        ],
      },
      {
        type: "paragraph",
        text: "The assessment can extend beyond the organisation itself to people involved in its management and sponsorship arrangements. Previous involvement with a non-compliant sponsor may also affect eligibility.",
      },
      { type: "heading", level: 2, text: "Key Personnel Requirements" },
      {
        type: "image",
        src: "/images/Key Personnel Requirements Infographic.webp",
        alt: "Infographic explaining the Authorising Officer, Key Contact and Level 1 User roles in sponsor licence management",
      },
      {
        type: "paragraph",
        text: "Every sponsor must appoint suitable people to manage its licence. These individuals are known as Key Personnel.",
      },
      {
        type: "table",
        headers: ["Role", "Main responsibility"],
        rows: [
          [
            "Authorising Officer",
            "A senior and competent person responsible for the organisation's sponsorship activities and the actions of SMS users.",
          ],
          ["Key Contact", "Acts as the main contact between the organisation and UKVI."],
          [
            "Level 1 User",
            "Manages daily sponsorship activities, including assigning Certificates of Sponsorship and reporting changes.",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "These roles can sometimes be held by the same person, provided they meet the eligibility conditions.",
      },
      {
        type: "paragraph",
        text: "The Authorising Officer and Level 1 User must generally be based in the UK and meet the relevant employment or organisational eligibility rules. The Authorising Officer must be sufficiently senior and responsible for the organisation's sponsorship arrangements. The Level 1 User must be an eligible person with an appropriate connection to the organisation.",
      },
      {
        type: "paragraph",
        text: "At least one eligible Authorising Officer and one Level 1 User must remain in place throughout the licence period. An organisation cannot rely on an unsuitable or unavailable individual to manage its sponsorship responsibilities.",
      },
      { type: "heading", level: 2, text: "HR Systems and Sponsorship Management" },
      {
        type: "paragraph",
        text: "Employers must have appropriate HR systems before applying for a sponsor licence. These systems should allow them to monitor sponsored workers and meet their legal responsibilities. Your processes should cover:",
      },
      {
        type: "list",
        items: [
          "Checking and recording employees' immigration status.",
          "Keeping copies of relevant identity and right-to-work documents.",
          "Monitoring attendance and unexplained absences.",
          "Maintaining current residential addresses and contact details.",
          "Tracking visa expiry dates and employment changes.",
          "Reporting relevant information to UKVI within the required deadlines.",
        ],
      },
      {
        type: "paragraph",
        text: "You do not necessarily need expensive HR software. A well-maintained digital or paper-based system can be suitable if it is reliable, accessible and consistently used.",
      },
      {
        type: "heading",
        level: 2,
        text: "Documents You Must Be Able to Provide: Appendix A Explained",
      },
      {
        type: "paragraph",
        text: "Supporting documents help the Home Office confirm that your business exists, operates lawfully and can meet sponsorship responsibilities.",
      },
      {
        type: "paragraph",
        text: "Most organisations must provide at least four supporting documents or combinations of documents. However, the exact requirements depend on the organisation's structure, business activities and immigration route. Common evidence includes:",
      },
      {
        type: "list",
        items: [
          "Certificate of incorporation or registration.",
          "Employer's liability insurance certificate, where applicable.",
          "HMRC employer PAYE registration evidence.",
          "Business bank statements.",
          "VAT registration evidence, where relevant.",
          "Commercial premises lease or ownership documents.",
          "Customer contracts and recent invoices.",
          "Relevant professional or regulatory registrations.",
        ],
      },
      {
        type: "table",
        headers: ["Business situation", "Examples of relevant evidence"],
        rows: [
          [
            "New business",
            "Incorporation documents, business premises evidence and available trading records.",
          ],
          [
            "Established company",
            "HMRC records, insurance, bank statements and customer contracts.",
          ],
          [
            "Charity",
            "Charity Commission registration or relevant evidence of charitable status.",
          ],
          [
            "Franchise business",
            "Franchise agreement and evidence of the operating business.",
          ],
          [
            "Regulated organisation",
            "Relevant registration or licence from the appropriate regulator.",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Some public bodies and other organisations listed in Appendix A have different document requirements. UKVI may also request additional information depending on the circumstances.",
      },
      {
        type: "paragraph",
        text: "For Skilled Worker applications, employers must normally provide additional information about their organisation and intended vacancies. This includes job titles, occupation codes, duties, salary, working hours and the skills required.",
      },
      { type: "heading", level: 2, text: "Requirements for the Job and the Worker" },
      {
        type: "paragraph",
        text: "Meeting the organisation requirements is only one part of obtaining a sponsor licence. Employers must also demonstrate that the jobs they intend to sponsor meet the relevant immigration rules.",
      },
      { type: "heading", level: 3, text: "Eligible Occupations and Skill Level" },
      {
        type: "paragraph",
        text: "For the Skilled Worker route, the position must appear on the relevant list of eligible occupations and meet the applicable skill-level requirements.",
      },
      {
        type: "paragraph",
        text: "Employers should identify the correct four-digit occupation code by examining the actual duties of the position rather than choosing a code simply because it appears to offer a convenient salary threshold.",
      },
      {
        type: "paragraph",
        text: "The job description must accurately reflect the work the employee will perform.",
      },
      { type: "heading", level: 3, text: "Salary Requirements" },
      {
        type: "paragraph",
        text: "Under the standard Skilled Worker rules in force in December 2026, the general salary threshold is £41,700 per year or the applicable going rate for the occupation, whichever is higher.",
      },
      {
        type: "paragraph",
        text: "Some applicants may qualify for lower salary thresholds under specific provisions, including certain new entrant and relevant transitional arrangements. These exceptions have their own conditions and should not be assumed to apply to every applicant.",
      },
      {
        type: "paragraph",
        text: "Employers must also consider working hours and how salary is paid. The salary must satisfy the relevant requirements across the applicable pay periods, not simply meet an annual figure on paper.",
      },
      {
        type: "paragraph",
        text: "For example, monthly paid workers must generally receive at least the required proportion of their annual salary over the relevant three-month period. Different monitoring periods apply to more frequent or irregular payment arrangements.",
      },
      { type: "heading", level: 3, text: "Genuine Vacancy and Credible Job Roles" },
      {
        type: "paragraph",
        text: "The Home Office expects every sponsored position to represent a genuine vacancy.",
      },
      {
        type: "paragraph",
        text: "Roles that may raise concerns include positions with no clear business purpose, inflated job titles, duties that do not match the occupation code or salaries that are inconsistent with the work.",
      },
      {
        type: "paragraph",
        text: "Employers should be able to explain why the position is needed, what responsibilities it involves and how it fits within the organisation.",
      },
      { type: "heading", level: 3, text: "Worker Eligibility" },
      {
        type: "paragraph",
        text: "The individual must also satisfy the conditions of their chosen immigration route. Depending on the visa, these may include English language ability, relevant qualifications or experience, previous employment with an overseas business and financial requirements.",
      },
      { type: "heading", level: 2, text: "Requirements by Immigration Route" },
      {
        type: "table",
        headers: ["Route", "Important employer requirements"],
        rows: [
          [
            "Skilled Worker",
            "Genuine eligible vacancy, appropriate occupation code and required salary.",
          ],
          [
            "Senior or Specialist Worker",
            "Eligible overseas group relationship and qualifying overseas employment history for the worker.",
          ],
          [
            "UK Expansion Worker",
            "Overseas business must meet trading and UK footprint requirements and have credible expansion plans.",
          ],
          [
            "Scale-up Worker",
            "Employer must meet the qualifying scale-up sponsor criteria.",
          ],
          [
            "Charity Worker",
            "Eligible charitable organisation and genuine temporary voluntary work.",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "For the UK Expansion Worker route, the overseas business must generally have traded for at least three years before applying, subject to specified exceptions. It must also establish a UK footprint and demonstrate credible plans to begin trading.",
      },
      {
        type: "paragraph",
        text: "Both UK Expansion Worker and Scale-up sponsor licences have a maximum validity of four years. Employers cannot simply apply for another licence of the same type when that period ends.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ongoing Requirements: What You Must Do to Keep Your Licence",
      },
      {
        type: "paragraph",
        text: "Obtaining approval is only the beginning. Employers must continue meeting sponsor licence duties throughout the period they hold the licence.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record-Keeping, Reporting and Monitoring",
      },
      {
        type: "paragraph",
        text: "Sponsors must maintain accurate employee records, monitor attendance, check immigration status and report relevant changes.",
      },
      {
        type: "paragraph",
        text: "Worker-related changes generally need to be reported within 10 working days. Significant organisational changes usually need to be reported within 20 working days, subject to specific exceptions.",
      },
      { type: "heading", level: 3, text: "SMS Access and Security Changes in 2026" },
      {
        type: "paragraph",
        text: "The Sponsorship Management System (SMS) is used to manage sponsorship activities. Mandatory multi-factor authentication (MFA) is being introduced for SMS users.",
      },
      {
        type: "paragraph",
        text: "From 9 September 2026, sponsors can no longer appoint new Level 2 Users. Existing Level 2 Users must be converted to Level 1 Users, if eligible, or deactivated by 8 March 2027.",
      },
      {
        type: "paragraph",
        text: "New automated inactivity procedures are also planned for early 2027. Employers should keep contact information accurate and ensure authorised users access their accounts regularly.",
      },
      { type: "heading", level: 3, text: "Compliance Checks and Licence Ratings" },
      {
        type: "paragraph",
        text: "UKVI may conduct compliance visits or digital checks to assess whether employers are meeting their duties.",
      },
      {
        type: "paragraph",
        text: "Depending on the seriousness of any concerns, the Home Office may downgrade, suspend or revoke a sponsor licence. Employers should therefore maintain accurate records and address compliance issues promptly.",
      },
      { type: "heading", level: 3, text: "Costs Employers Must Pay" },
      {
        type: "paragraph",
        text: "Employers must pay their own sponsor licence application fees and other specified sponsorship costs. They must not unlawfully pass prohibited sponsorship costs to sponsored workers.",
      },
      { type: "heading", level: 2, text: "Sponsor Licence Requirements Checklist" },
      {
        type: "paragraph",
        text: "Before applying, employers can use this checklist to assess their readiness.",
      },
      {
        type: "table",
        headers: ["Requirement", "Ready?"],
        rows: [
          ["Genuine and lawfully operating UK organisation", "Yes / No"],
          ["Suitable owners and Key Personnel", "Yes / No"],
          ["Eligible Authorising Officer and Level 1 User", "Yes / No"],
          ["Required supporting documents available", "Yes / No"],
          ["Genuine eligible vacancies identified", "Yes / No"],
          ["Salary and occupation requirements checked", "Yes / No"],
          ["Appropriate HR and record-keeping systems", "Yes / No"],
          ["Ability to meet ongoing reporting duties", "Yes / No"],
          ["Relevant professional or regulatory registrations", "Yes / No"],
        ],
      },
      {
        type: "paragraph",
        text: "The requirements should be checked against the relevant Home Office sponsor guidance and Appendix A before an application is submitted.",
      },
      { type: "heading", level: 2, text: "What Happens If You Don't Meet the Requirements?" },
      {
        type: "paragraph",
        text: "The Home Office can refuse a sponsor licence application if the organisation fails to satisfy eligibility, suitability, documentation or compliance requirements. Previous refusals and revocations can also affect when a business may apply again.",
      },
      {
        type: "table",
        headers: ["Previous decision", "Typical restriction"],
        rows: [
          ["Previous unsuccessful application", "Usually six months before applying again."],
          ["First sponsor licence revocation", "Normally 12 months."],
          ["Multiple sponsor licence revocations", "Normally 24 months."],
        ],
      },
      {
        type: "paragraph",
        text: "These are general cooling-off periods, and specific exceptions may apply.",
      },
      {
        type: "paragraph",
        text: "Where an employer believes a refusal resulted from a simple caseworker error or relevant information was overlooked, it may be possible to use the pre-licence error correction process. This is not a full appeal or an opportunity to introduce new evidence that was unavailable when the original application was submitted.",
      },
      {
        type: "linkedParagraph",
        before: "For a practical explanation of the application process, read our guide on ",
        label: "How to Apply for a Sponsor Licence in the UK",
        href: "/blog/how-to-apply-for-sponsor-licence-uk/",
        after: ".",
      },
      { type: "heading", level: 2, text: "Final Thoughts" },
      {
        type: "paragraph",
        text: "Meeting the UK sponsor licence requirements involves demonstrating that your organisation is genuine, suitable and capable of managing sponsored workers responsibly. From appointing eligible Key Personnel and preparing Appendix A documents to establishing HR systems and checking genuine vacancies, every part of the process matters.",
      },
      {
        type: "paragraph",
        text: "Before submitting an application, employers should review their business structure, recruitment plans and compliance arrangements. If you are unsure whether your organisation is ready, Visa Direct Immigration can help assess your circumstances and provide guidance on preparing a sponsor licence application.",
      },
    ],
  },
  {
    id: "post-sponsor-licence-application-guide",
    slug: "how-to-apply-for-sponsor-licence-uk",
    published: true,
    title: "How to Apply for a Sponsor Licence in the UK: 7 Steps From Start to Decision",
    category: "Sponsor Licence",
    date: "December 14, 2026",
    excerpt:
      "Not sure how to apply for a sponsor licence UK businesses need? Follow our steps covering eligibility, Appendix A documents, 2027 fees and timelines.",
    seoTitle: "How to Apply for a Sponsor Licence UK: Step-by-Step Guide",
    metaDescription:
      "Not sure how to apply for a sponsor licence UK businesses need? Follow our steps covering eligibility, Appendix A documents, 2027 fees and timelines.",
    mainKeyword: "how to apply for a sponsor licence UK",
    publishedAt: "2026-12-14",
    lastModified: "2026-12-14",
    heroImage:
      "/images/How to Apply for a Sponsor Licence in the UK 7 Steps From Start to Decision.webp",
    heroImageAlt:
      "How to Apply for a Sponsor Licence in the UK: 7 Steps From Start to Decision",
    featuredImagePlaceholderText: "Sponsor licence application guide",
    tags: ["Sponsor Licence", "UK Employers", "Skilled Worker", "Appendix A"],
    contentBlocks: [
      {
        type: "paragraph",
        text: "If you want to hire someone from outside the UK, you will usually need a sponsor licence from the Home Office first. Knowing how to apply for a sponsor licence in the UK saves you time and avoids costly mistakes, because the application fee is not refunded if your application is refused.",
      },
      {
        type: "paragraph",
        text: "This guide follows the current Home Office sponsor guidance (version 12/26, published on 7 December 2026). It covers eligibility, who to appoint, the documents you need, the 2026 costs and what happens after you apply.",
      },
      {
        type: "callout",
        label: "Quick answer",
        text: "The organisation completes the Home Office online application itself, chooses its sponsorship routes, names an Authorising Officer, a Key Contact and a Level 1 User, and pays the fee. It then emails the signed submission sheet and its supporting documents within 5 working days. Most decisions take under 8 weeks.",
      },
      { type: "heading", level: 2, text: "What Is a UK Sponsor Licence and Who Needs One?" },
      {
        type: "paragraph",
        text: "A sponsor licence is permission from the Home Office to employ people who do not already have the right to work in the UK. A worker must have a job offer from an approved sponsor, and the sponsor confirms it by assigning a Certificate of Sponsorship (CoS). The worker needs that certificate before they can make a valid visa application.",
      },
      {
        type: "paragraph",
        text: "Holding a licence is a privilege, not a right. The Home Office can refuse, downgrade, suspend or revoke it if you fail to meet your duties.",
      },
      { type: "heading", level: 3, text: "Who does not need a sponsor licence?" },
      {
        type: "paragraph",
        text: "You do not need a licence to employ certain people, including:",
      },
      {
        type: "list",
        items: [
          "Irish citizens (with very limited exceptions)",
          "People with settled or pre-settled status under the EU Settlement Scheme",
          "People with indefinite leave to enter or remain in the UK",
        ],
      },
      {
        type: "paragraph",
        text: "Section S1 of the sponsor guidance gives the full list. Check it before assuming you need a licence for a particular hire.",
      },
      { type: "heading", level: 3, text: "Worker licence or Temporary Worker licence?" },
      {
        type: "paragraph",
        text: "You can apply for one type or both, and for as many routes as you are eligible for. Those routes become the only ones you can sponsor on.",
      },
      {
        type: "table",
        headers: ["Licence type", "Main routes", "Typical use"],
        rows: [
          [
            "Worker",
            "Skilled Worker, Senior or Specialist Worker, Minister of Religion, International Sportsperson",
            "Long-term skilled roles",
          ],
          [
            "Temporary Worker",
            "Charity Worker, Creative Worker, Scale-up, Seasonal Worker, Graduate Trainee, UK Expansion Worker, Service Supplier, Secondment Worker, Government Authorised Exchange, International Agreement, Religious Worker",
            "Fixed-term or specialist work",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Most employers apply for the Skilled Worker route. The Global Business Mobility routes suit overseas companies moving staff to the UK.",
      },
      { type: "heading", level: 2, text: "Is Your Business Eligible? What the Home Office Checks" },
      {
        type: "paragraph",
        text: "The Home Office wants to see that you are a genuine organisation, that you can offer real jobs and that you can meet your sponsor duties. It judges this on your documents, your Key Personnel and, sometimes, a compliance visit.",
      },
      { type: "heading", level: 3, text: "A genuine, trading UK organisation" },
      {
        type: "paragraph",
        text: "Your business must be operating or trading lawfully in the UK. The guidance gives two examples of what it will not accept. In the first, your bank account shows no transactions with real customers and your money comes only from a related company or investors. In the second, your invoices are mostly with companies you own or share people with, which it calls circular trading.",
      },
      {
        type: "paragraph",
        text: "The guidance also warns about businesses that seem to exist mainly to bring in one specific person. An example is an overseas national who registers a UK company and then names a UK employee as Level 1 User to sponsor them.",
      },
      { type: "heading", level: 3, text: "Eligible and credible roles" },
      {
        type: "paragraph",
        text: "You must be able and willing to offer an eligible role. For the Skilled Worker route, GOV.UK says the salary must be at least £41,700 a year or the going rate for the occupation, whichever is higher. Lower thresholds apply in some cases, for example £33,400 for jobs on the Immigration Salary List and for new entrants. From 8 April 2026, sponsors must also pay at least the required rate in each pay period, not just on an annual basis.",
      },
      {
        type: "paragraph",
        text: "The Home Office also tests whether the role makes sense for your business. Its examples include a small takeaway claiming it needs a full-time HR manager, and salaries that do not fit your turnover. If you cannot explain how you will fund a role, expect questions.",
      },
      { type: "heading", level: 3, text: "Suitability checks" },
      {
        type: "paragraph",
        text: "The Home Office will refuse an application if anyone it counts as ‘you’ (owners, directors and Key Personnel) has an unspent conviction for a relevant offence. The same applies to certain unpaid civil penalties and to a legal bar on acting as a company director. It will normally refuse if a Key Personnel member was named at a sponsor that was refused in the last 6 months or revoked in the last 12 months.",
      },
      { type: "heading", level: 2, text: "Before You Apply: Preparation Checklist" },
      {
        type: "paragraph",
        text: "Most failed applications are lost in preparation, not on the form itself. Work through these decisions first.",
      },
      { type: "heading", level: 3, text: "Choose your routes and estimate your CoS numbers" },
      {
        type: "paragraph",
        text: "Decide which routes you need. The online form asks how many Certificates of Sponsorship you expect to assign in your first year, with reasons. If you say you are unsure when you will recruit, your allocation can be set to zero, which defeats the purpose of applying.",
      },
      {
        type: "paragraph",
        text: "Skilled Worker sponsors are asked for ‘Undefined’ CoS, used for workers already in the UK who are extending or switching. Workers applying from abroad need a ‘Defined’ CoS, requested separately after the licence is granted.",
      },
      { type: "heading", level: 3, text: "Appoint your Key Personnel" },
      {
        type: "paragraph",
        text: "You must name three roles on the form. One person can fill more than one role if they are eligible. All must be based in the UK, hold a National Insurance number (unless exempt) and not be contractors or consultants hired for a specific purpose.",
      },
      {
        type: "table",
        headers: ["Role", "What they do", "Who can fill it"],
        rows: [
          [
            "Authorising Officer",
            "Holds overall responsibility for sponsor activity, signs the submission sheet",
            "A paid member of staff or office holder. Cannot be a representative",
          ],
          [
            "Key Contact",
            "Main contact for the Home Office during your application",
            "Staff member, office holder or a UK-based representative",
          ],
          [
            "Level 1 User",
            "Runs day-to-day activity in the Sponsorship Management System (SMS)",
            "At least one must be an employee, director or partner and a settled worker, with limited exceptions",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The settled worker requirement for new applicants catches many employers out. If you do not have a Level 1 User who meets both tests, the Home Office will refuse your application.",
      },
      {
        type: "paragraph",
        text: "You cannot name a representative as Level 1 User when you first apply, though you can add one after your licence is granted. The Level 2 User role can no longer be used for new appointments.",
      },
      { type: "heading", level: 3, text: "Branches, franchises and agencies" },
      {
        type: "paragraph",
        text: "If you have several sites or related companies, you can apply for one licence covering your head office and all UK branches, or you can license branches separately. Franchises under your control can go either way. Separate franchise businesses each need their own licence.",
      },
      {
        type: "paragraph",
        text: "Recruitment agencies can only sponsor workers they will employ directly in their own business. They cannot sponsor someone and then supply them as labour to a client.",
      },
      { type: "heading", level: 2, text: "How to Apply for a Sponsor Licence: Step by Step" },
      {
        type: "image",
        src: "/images/How to Apply for a Sponsor Licence Step by Step.webp",
        alt: "How to Apply for a Sponsor Licence: Step by Step",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Check eligibility and choose your routes. Read Part 1 of the sponsor guidance and the guidance for each route you want.",
          "Appoint your Key Personnel. Confirm each person meets the rules in the table above.",
          "Gather your supporting documents. Work out your Appendix A requirements before you start (see the next section).",
          "Register and complete the online form. Register through the UKVI sponsor application service, then log in and complete the form. It takes about 20 to 30 minutes with everything to hand. The Home Office cannot give you a copy afterwards, so take screenshots as you go.",
          "Pay the fee. An application is invalid if the full fee is not paid.",
          "Send your submission sheet and documents. Email all pages of the signed and dated submission sheet, plus the documents, within 5 working days. Your covering email must also say if you have been removed from a sponsor register in the last 5 years, have a pending prosecution, or know of a related business that failed to pay VAT or excise duty.",
          "Respond quickly to requests. If the Home Office needs more, it emails your Key Contact and gives you 5 working days. Miss the deadline and the application is refused without a refund.",
        ],
      },
      {
        type: "paragraph",
        text: "The organisation must make the application itself. A representative can help you complete it, but if they submit it for you, it will be refused and the fee will not be refunded.",
      },
      { type: "heading", level: 2, text: "Appendix A Supporting Documents Explained" },
      { type: "heading", level: 3, text: "Why ‘four documents’ is only part of the answer" },
      {
        type: "paragraph",
        text: "Most organisations must send at least four documents, or four combinations of documents. That total includes any documents that are mandatory for your organisation type or route. Skilled Worker applicants must also send information about their business and the jobs they plan to fill, on top of the four.",
      },
      {
        type: "paragraph",
        text: "The mandatory requirements depend on who you are:",
      },
      {
        type: "list",
        items: [
          "Charities: proof of charitable status, often checked online if you give your register number.",
          "Franchisees: the franchise agreement signed by both parties.",
          "Start-ups (trading under 18 months): a recent, fully itemised bank statement from a bank regulated by the Prudential Regulation Authority and the Financial Conduct Authority, showing the bank’s logo.",
          "Regulated businesses: proof of registration with your regulator, such as the Care Quality Commission for care providers.",
        ],
      },
      {
        type: "paragraph",
        text: "Some organisations need far fewer documents, including listed public bodies, companies on the London Stock Exchange Main Market and Scale-up applicants.",
      },
      {
        type: "paragraph",
        text: "If a mandatory document is missing or incorrect, the application is rejected and the fee refunded. If a non-mandatory document is missing, you get 5 working days to fix it, and a refusal after that means no refund.",
      },
      { type: "heading", level: 3, text: "Common documents employers send" },
      {
        type: "paragraph",
        text: "If you still need documents to reach four, the guidance lists these options:",
      },
      {
        type: "list",
        items: [
          "HMRC registration for PAYE, Corporation Tax or VAT",
          "Your latest annual accounts (often checked on Companies House)",
          "Bank statements or a letter from your bank (together they count as one document)",
          "Employer’s liability insurance of at least £5 million",
          "A business lease signed by all parties, or proof of ownership",
          "Evidence of recent business activity, such as client invoices or contracts",
        ],
      },
      {
        type: "paragraph",
        text: "For example, a limited company that has traded for 10 months and wants to sponsor a Skilled Worker would normally send a regulated bank statement (mandatory for start-ups), plus three more documents, such as PAYE registration, employer’s liability insurance and a lease. It would also send its hierarchy chart and job details.",
      },
      {
        type: "paragraph",
        text: "Send files as PDF, JPEG or PNG, with titles of 25 characters or fewer and no special characters. Documents not in English or Welsh need a certified translation.",
      },
      { type: "heading", level: 2, text: "How Long Does It Take, and What Happens After You Apply?" },
      {
        type: "paragraph",
        text: "GOV.UK says most applications are decided in under 8 weeks. The priority service aims for a decision within 10 working days, but only a limited number of requests are accepted each day.",
      },
      {
        type: "paragraph",
        text: "The Home Office may carry out a compliance check before deciding. This can include a visit to your main office and to any location where sponsored workers will be based, including a worker’s home address if they work from home. Remote video checks are possible too. If you run a virtual business with little or no office space, a check is highly likely.",
      },
      {
        type: "paragraph",
        text: "If your application is granted, the decision letter goes to your Authorising Officer by email. It states your sponsor licence number and the maximum CoS you may assign. Mark emails from the Home Office domain as trusted so they do not land in spam.",
      },
      { type: "heading", level: 2, text: "After You Are Granted a Licence: The First 90 Days" },
      {
        type: "paragraph",
        text: "A new licence is rated A. It is valid indefinitely unless revoked or surrendered, apart from UK Expansion Worker and Scale-up licences, which are capped at 4 years. A few early tasks matter more than most:",
      },
      {
        type: "list",
        items: [
          "Log in to the SMS. Multi-factor authentication is now mandatory, so your Level 1 Users’ phone numbers, email addresses and dates of birth must be correct.",
          "Keep accounts active. A new automated process due in early 2027 will warn users after 90 days without login (30 days for new accounts) and deactivate accounts 30 days later. Losing every Level 1 User can lead to suspension and revocation.",
          "Convert any Level 2 Users to Level 1 or deactivate them by 8 March 2027.",
          "Set up your records and reporting. You must keep records for each sponsored worker and report certain changes, such as a worker not starting or being absent without permission.",
          "Check the register. Your licence rating appears on the published register of licensed sponsors.",
        ],
      },
      {
        type: "paragraph",
        text: "The Home Office monitors sponsors continuously, including through HMRC checks. If it has concerns, it can cut your CoS allocation, downgrade you to a B rating, suspend your licence or revoke it.",
      },
      { type: "heading", level: 2, text: "Frequently Asked Questions" },
      {
        type: "faq",
        items: [
          {
            question: "Can I apply for a sponsor licence myself?",
            answer:
              "Yes. The organisation must complete and submit the online application itself. A representative can help you prepare it but cannot submit it for you.",
          },
          {
            question: "How much does a sponsor licence cost in the UK?",
            answer:
              "The application fee for a Worker licence is £611 for small or charitable sponsors and £1,682 for medium or large sponsors. A Temporary Worker licence is £611 for everyone. Each CoS and, for most Skilled Worker hires, the Immigration Skills Charge cost extra.",
          },
          {
            question: "How long does a sponsor licence take?",
            answer:
              "Most applications are decided in under 8 weeks. The £750 priority service aims for 10 working days, subject to daily limits.",
          },
          {
            question: "Can a new business get a sponsor licence?",
            answer:
              "Yes, if it is genuinely operating or trading in the UK and can offer credible eligible roles. Businesses trading for under 18 months must send a regulated bank statement.",
          },
          {
            question: "What documents do I need for a sponsor licence?",
            answer:
              "Most applicants send at least four documents, including any that are mandatory for their organisation type and route. Skilled Worker applicants also send details about the business and the jobs. Check Appendix A before you apply.",
          },
          {
            question: "Who can be an Authorising Officer?",
            answer:
              "A paid member of staff or office holder who is the most senior person responsible for recruiting sponsored workers and meeting sponsor duties. They must be based in the UK. A representative cannot fill the role.",
          },
          {
            question: "What happens if my sponsor licence application is refused?",
            answer:
              "The fee is not refunded. You can send an error correction request within 14 calendar days if there was a caseworker error, or reapply once any cooling-off period ends, which is normally 6 months.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Final Thoughts" },
      {
        type: "paragraph",
        text: "Applying for a UK sponsor licence is less about the 30-minute online form and more about preparation: the right Key Personnel, a genuine business case and a complete document set. Start with the Home Office guidance, check the settled worker and Appendix A rules for your organisation, and keep your Authorising Officer and Key Contact available once you apply. If your case is complicated, speak to a regulated adviser before you submit.",
      },
    ],
  },
  {
    id: "post-2",
    slug: "skilled-worker-visa",
    published: false,
    title: "Skilled Worker Visa: Your Gateway to UK Professional Opportunities",
    category: "Skilled Worker Visa",
    date: "February 20, 2026",
    excerpt:
      "A comprehensive analysis of general salary minimums, occupation codes, and employer sponsorship compliance for career advancement in the UK.",
    content: [
      "In an interconnected international economy, the United Kingdom continues to attract skilled international talent across tech, healthcare, engineering, and finance. The points-based immigration system requires a clear understanding of Standard Occupational Classification (SOC) codes.",
      "Employers must ensure that job offers comply with the updated salary thresholds. Candidates must prepare verified academic transcripts, valid English language certifications, and appropriate criminal record clearances.",
      "At Visa Direct Immigration, we assist both sponsor businesses and skilled professionals in ensuring fast, compliant submissions that minimize delays and avoid administrative refusal.",
    ],
    tags: ["Skilled Worker", "Career in UK", "Sponsorship"],
    featuredImagePlaceholderText: "Skilled Professional Career Path",
  },
  {
    id: "post-3",
    slug: "parents-visa",
    published: false,
    title: "Simplified Parent's Visa Navigation: Practical Insights and Requirements",
    category: "Parent's Visa",
    date: "February 21, 2026",
    excerpt:
      "Understand the legal standards required when applying to live in the UK to care for or be reunited with your British or settled family.",
    content: [
      "Family unity is at the heart of our legal practice. Applying for a UK Parent Visa requires demonstrating genuine parental responsibility or active ongoing access rights to a child who is British or settled in the UK.",
      "Key evidence includes proving shared parental involvement, financial independence without recourse to public funds, and meeting accommodation criteria in accordance with Appendix FM.",
      "Properly structuring supporting documentation—such as schooling reports, medical involvement, and co-parenting agreements—is essential to proving the child's best interests are safeguarded.",
    ],
    tags: ["Family Reunification", "Parent Visa", "UK Settlement"],
    featuredImagePlaceholderText: "Family Care & Parental Reunion",
  },
  {
    id: "post-4",
    slug: "visit-visa-reuniting-mother-and-daughter",
    published: false,
    title: "Visit Visa Success: Reuniting Families Across Borders",
    category: "Success Stories",
    date: "July 22, 2026",
    excerpt:
      "A real-world case study showcasing how thorough evidence of home ties turned a previous refusal into a successful multi-entry visit visa.",
    content: [
      "When a client came to us following two prior standard visitor visa refusals, our legal team reviewed the Home Office decision letters to identify the exact grounds for refusal: insufficient proof of economic ties to her home country.",
      "We rebuilt the application from the ground up, preparing comprehensive property valuations, family commitments evidence, and clear itinerary financing.",
      "The visa was granted within 15 working days, allowing a long-overdue family reunion in Bristol.",
    ],
    tags: ["Visitor Visa", "Family Success", "Appeal Strategy"],
    featuredImagePlaceholderText: "Family Reunion and Visitor Visa",
  },
  {
    id: "post-5",
    slug: "immigration-attorney-london-how-to-choose",
    published: false,
    title: "Choosing the Right Immigration Consultant: 5 Essential Criteria",
    category: "Legal Advice",
    date: "August 14, 2026",
    excerpt:
      "What discerning applicants should look for in legal expertise, transparent fixed-fee structures, and proven track records.",
    content: [
      "Navigating UK immigration law requires absolute diligence and trust. Choosing the right representative can make the difference between a seamless approval and months of costly appeals.",
      "Ensure your representative is fully regulated, provides written transparent pricing with no hidden charges, and offers direct access to qualified case managers.",
    ],
    tags: ["Legal Advice", "Consultancy", "Transparency"],
    featuredImagePlaceholderText: "Professional Legal Advisory",
  },
];

export function getPublishedBlogPosts(): PublishedBlogPost[] {
  return blogPosts.filter(
    (post): post is PublishedBlogPost => post.published,
  );
}
