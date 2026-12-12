import Link from "next/link";
export const metadata = { title: "Page Not Found" };
export default function NotFound() {
  return (<div className="wrap page" style={{ textAlign: "center", paddingTop: 70 }}>
    <p className="eyebrow" style={{ color: "#15803d" }}>404</p>
    <h1>This page has sold out… or never existed</h1>
    <p className="lead" style={{ margin: "0 auto 24px" }}>The page you're looking for isn't here. Browse current stock instead — new appliances land regularly.</p>
    <Link className="btn" href="/shop">Shop Appliances</Link>{" "}
    <Link className="btn btnGhost" href="/">Back Home</Link>
  </div>);
}
