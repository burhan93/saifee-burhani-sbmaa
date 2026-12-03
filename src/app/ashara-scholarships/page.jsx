import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/ashara-scholarships/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="ashara-scholarships" />;
}
