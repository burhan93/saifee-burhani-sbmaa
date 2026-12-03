import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/mentorship/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="mentorship" />;
}
