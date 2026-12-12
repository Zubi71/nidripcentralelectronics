import "./globals.css";
import StoreProvider from "../components/StoreProvider";
export const metadata = {
  metadataBase: new URL("https://nidripcentralelectronics.co.uk"),
  title: { default: "NI DRIP CENTRAL | Electronics & Appliances Belfast", template: "%s | NI DRIP CENTRAL" },
  description: "Belfast's local electronics & appliances store. Fridges, freezers, dishwashers, ovens, TVs and small appliances at honest prices, with fast local delivery. Call 028 9558 3057.",
  keywords: ["appliances Belfast", "fridge freezer Belfast", "dishwasher", "built-in oven", "NI Drip Central"],
  openGraph: { title: "NI DRIP CENTRAL Electronics & Appliances", description: "Best deals on electronics & appliances in Belfast. Fast delivery, warranty on select products.", images: ["/logo.png"], type: "website" },
};
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body><StoreProvider>{children}</StoreProvider></body>
    </html>
  );
}
