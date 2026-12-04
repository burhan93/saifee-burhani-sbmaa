import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";
import PostMeta from "@/components/PostMeta";
import content from "@/content/pages";

const PATH = "/sbmaa-annual-medical-conference-2024/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/sbmaa-2024-conference-1484.jpg" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="sbmaa-annual-medical-conference-2024" heroImage="/wp-content/uploads/sbmaa-2024-conference-1484.jpg" before={<PostMeta path={PATH} page={content["sbmaa-annual-medical-conference-2024"]} />} />;
}
