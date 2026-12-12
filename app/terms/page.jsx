import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["terms"].title, description: PAGES["terms"].intro };
export default function Page() { const p = PAGES["terms"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
