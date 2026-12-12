import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["company-details"].title, description: PAGES["company-details"].intro };
export default function Page() { const p = PAGES["company-details"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
