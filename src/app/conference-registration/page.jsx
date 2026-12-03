import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/conference-registration/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="conference-registration" embedTitles={["SBMAA conference registration form"]} />;
}
