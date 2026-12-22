export interface OfficeConfig {
  id: "ilford" | "bristol" | "birmingham" | "reading";
  city: string;
  name: string;
  fullAddress: string;
  phone: string;
  email: string;
  hours: string;
  active: boolean;
  published: boolean;
  primary?: boolean;
  todoConfirm?: string;
}

export interface AdviserConfig {
  id: string;
  name: string;
  iaaLevel: string;
  bio: string;
  photo?: string;
  isTodo: boolean;
}

export interface ClaimConfig {
  key: "years" | "clients" | "approvals" | "countries" | "fixedFee";
  label: string;
  value: string;
  evidenced: boolean;
}

export const SITE_CONFIG = {
  legalName: "Visa Direct Immigration Limited",
  brand: "Visa Direct Immigration",
  iaaNumber: "202200058",
  url: "https://visadirectimmigration.com",
  phone: "0333 004 0117",
  phoneHref: "tel:03330040117",
  email: "info@visadirectimmigration.com",
  disclaimer:
    "Visa Direct Immigration Limited is regulated by the Immigration Advice Authority (IAA), Registration No. 202200058. We provide regulated UK immigration advice and application support. No immigration adviser can guarantee the outcome of a Home Office application.",
  offices: [
    {
      id: "ilford",
      city: "Ilford",
      name: "Ilford Office (Primary)",
      fullAddress: "103 Cranbrook Road, Ilford, IG1 4PU, United Kingdom",
      phone: "0333 004 0117",
      email: "info@visadirectimmigration.com",
      hours: "Monday – Friday: 9:00 AM – 6:00 PM",
      active: true,
      published: true,
      primary: true,
    },
    {
      id: "bristol",
      city: "Bristol",
      name: "Bristol Office",
      fullAddress: "Park House, Business Center, 10 Park St, Bristol, BS1 5HX, United Kingdom",
      phone: "0333 004 0117",
      email: "info@visadirectimmigration.com",
      hours: "Monday – Friday: 9:00 AM – 6:00 PM",
      active: true,
      published: true,
    },
    {
      id: "birmingham",
      city: "Birmingham",
      name: "Birmingham Office",
      fullAddress: "66-68 Hagley Rd, Birmingham, B16 8PF, United Kingdom",
      phone: "0333 004 0117",
      email: "info@visadirectimmigration.com",
      hours: "Monday – Friday: 9:00 AM – 6:00 PM",
      active: true,
      published: true,
    },
  ] as OfficeConfig[],
  advisers: [
    {
      id: "lead-adviser",
      name: "[TODO: client to supply adviser name]",
      iaaLevel: "[TODO: client to supply IAA level]",
      bio: "[TODO: client to supply adviser biography and experience]",
      isTodo: true,
    },
  ] as AdviserConfig[],
  claims: [
    { key: "years", label: "Years of Experience", value: "25+", evidenced: false },
    { key: "clients", label: "Clients Assisted", value: "500+", evidenced: false },
    { key: "approvals", label: "Visa Approvals", value: "1,750+", evidenced: false },
    { key: "countries", label: "Countries Covered", value: "70+", evidenced: false },
    { key: "fixedFee", label: "Fixed-Fee Consultations", value: "Fixed-fee", evidenced: false },
  ] as ClaimConfig[],
} as const;

export function getActiveOffices(): OfficeConfig[] {
  return SITE_CONFIG.offices.filter((o) => o.active);
}

export function getPublishedOffices(): OfficeConfig[] {
  return SITE_CONFIG.offices.filter((o) => o.active && o.published);
}

export function getEvidencedClaims(): ClaimConfig[] {
  return SITE_CONFIG.claims.filter((c) => c.evidenced);
}
