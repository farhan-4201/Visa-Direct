import { Metadata } from "next";
import ServiceDetailPage, {
  generateMetadata as generateSlugMetadata,
} from "@/app/services/[slug]/page";

export async function generateMetadata(): Promise<Metadata> {
  return generateSlugMetadata({
    params: Promise.resolve({ slug: "indefinite-leave-to-remain" }),
  });
}

export default function IndefiniteLeaveToRemainPage() {
  return <ServiceDetailPage params={Promise.resolve({ slug: "indefinite-leave-to-remain" })} />;
}
