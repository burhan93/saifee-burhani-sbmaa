import { pageMetadata } from "@/lib/seo";
import LegacyPage from "@/components/LegacyPage";

const PATH = "/webinar/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return <LegacyPage path={PATH} id="webinar" embedTitles={["SBMAA Webinar Series – Obesity: Thinking Outside the Lines (video)", "SBMAA Webinar: Inpatient Management of Stroke (video)"]} />;
}
