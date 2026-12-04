import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/conference/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/sbmaa-2024-conference-1436.jpg" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="conference" heroImage="/wp-content/uploads/sbmaa-2024-conference-1436.jpg" embedTitles={["Map: Hyatt Regency New Brunswick", "Map: Masjid ul Zainee, New Brunswick, NJ"]} />;
}
