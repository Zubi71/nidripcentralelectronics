import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: "Refund Policy" };
export default function Page() { const p = PAGES["refund-returns"]; return <ContentPage title="Refund Policy" intro={p.intro} sections={p.sections} />; }
