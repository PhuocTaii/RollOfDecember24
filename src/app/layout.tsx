import type { Metadata, Viewport } from "next";
import { Baloo_2, Caveat, Nunito } from "next/font/google";
import data from "../../public/data/birthday.json";
import "./globals.css";

const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin", "vietnamese"], weight: ["500", "600", "700"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin", "vietnamese"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin", "latin-ext"] });

// shortcut: tab title/description are read from birthday.json at build time; redeploy after editing it.
export const metadata: Metadata = {
  title: `${data.site.title} · ${data.recipient.name}`,
  description: data.site.tagline,
};

export const viewport: Viewport = { themeColor: "#F5E8D2" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${baloo.variable} ${nunito.variable} ${caveat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
