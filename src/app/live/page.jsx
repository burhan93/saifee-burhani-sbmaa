import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/live/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="live" embedTitles={["SBMAA 2026 Conference livestream (Vimeo)"]} />;
}
