import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["privacy-policy"].title, description: PAGES["privacy-policy"].intro };
export default function Page() { const p = PAGES["privacy-policy"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
