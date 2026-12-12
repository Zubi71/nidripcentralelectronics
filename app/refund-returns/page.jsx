import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["refund-returns"].title, description: PAGES["refund-returns"].intro };
export default function Page() { const p = PAGES["refund-returns"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
