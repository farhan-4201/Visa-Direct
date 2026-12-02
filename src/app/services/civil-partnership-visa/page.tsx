import { Metadata } from "next";
import ServiceDetailPage, {
  generateMetadata as generateSlugMetadata,
} from "@/app/services/[slug]/page";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({
    params: Promise.resolve({ slug: "civil-partnership-visa" }),
  });
}

export default function CivilPartnershipVisaPage() {
  return <ServiceDetailPage params={Promise.resolve({ slug: "civil-partnership-visa" })} />;
}
