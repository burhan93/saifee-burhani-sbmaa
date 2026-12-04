import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/news-and-events/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/saifee-hospital-alliance-01.webp" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="news-and-events" heroImage="/wp-content/uploads/saifee-hospital-alliance-01.webp" />;
}
