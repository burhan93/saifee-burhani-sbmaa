import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/conference/niyaz-e-hussain-as/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="conference__niyaz-e-hussain-as" embedTitles={["Niyaz-e-Hussain AS form"]} />;
}
