import type { Metadata } from "next";
import FacebookPixel from "@/components/FacebookPixel";
import { settings } from "@/lib/settings";
import "./globals.css";

export const metadata: Metadata = {
  title: `${settings.name} — ${settings.role} in Cameroon`,
  description: settings.tagline,
  openGraph: {
    title: `${settings.name} — ${settings.role}`,
    description: settings.tagline,
    locale: "en_CM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${settings.name} — ${settings.role}`,
    description: settings.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <FacebookPixel />
        {children}
      </body>
    </html>
  );
}