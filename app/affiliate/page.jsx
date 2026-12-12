import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["affiliate"].title, description: PAGES["affiliate"].intro };
export default function Page() { const p = PAGES["affiliate"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
