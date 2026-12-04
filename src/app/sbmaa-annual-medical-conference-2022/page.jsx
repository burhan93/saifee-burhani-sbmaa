import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";
import PostMeta from "@/components/PostMeta";
import content from "@/content/pages";

const PATH = "/sbmaa-annual-medical-conference-2022/";

export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/conference_2022_010.webp" });

export default function Page() {
  return <LegacyPage lightbox path={PATH} id="sbmaa-annual-medical-conference-2022" heroImage="/wp-content/uploads/conference_2022_010.webp" embedTitles={["SBMAA Annual Medical Conference 2022 video playlist"]} before={<PostMeta path={PATH} page={content["sbmaa-annual-medical-conference-2022"]} />} />;
}
