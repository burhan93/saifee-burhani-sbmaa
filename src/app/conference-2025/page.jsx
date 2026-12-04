import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/conference-2025/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/sbmaa-2024-conference-1436.jpg" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="conference-2025" heroImage="/wp-content/uploads/sbmaa-2024-conference-1436.jpg" embedTitles={["Map: Warner Center Hilton, Los Angeles", "Map: Masjid ul Ezzi, Los Angeles"]} />;
}
