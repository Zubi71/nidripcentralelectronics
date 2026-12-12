import { ContentPage } from "../../components/StoreProvider";
import { PAGES } from "../../lib/content";
export const metadata = { title: PAGES["shipping-policy"].title, description: PAGES["shipping-policy"].intro };
export default function Page() { const p = PAGES["shipping-policy"]; return <ContentPage title={p.title} intro={p.intro} sections={p.sections} />; }
