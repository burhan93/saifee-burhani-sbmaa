import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";
import PostMeta from "@/components/PostMeta";
import content from "@/content/pages";

const PATH = "/sbmaa-annual-medical-conference-2023/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/sbmaa-annual-conference-cover.webp" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="sbmaa-annual-medical-conference-2023" heroImage="/wp-content/uploads/sbmaa-annual-conference-cover.webp" embedTitles={["SBMAA Annual Medical Conference 2023 video playlist"]} before={<PostMeta path={PATH} page={content["sbmaa-annual-medical-conference-2023"]} />} />;
}
