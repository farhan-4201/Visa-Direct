import { Metadata } from "next";
import ServiceDetailPage, {
  generateMetadata as generateSlugMetadata,
} from "@/app/services/[slug]/page";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({
    params: Promise.resolve({ slug: "graduate-visa" }),
  });
}

export default function GraduateVisaPage() {
  return <ServiceDetailPage params={Promise.resolve({ slug: "graduate-visa" })} />;
}
