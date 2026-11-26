import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mikefiddler.com"),
  title: "Real Estate Coach for Agents | Mike Fiddler, Connecticut",
  description:
    "Coaching that helps real estate agents win more listings without buying leads. Free Friday call, Experience the Difference training, group and one-on-one coaching with Mike Fiddler.",
  openGraph: {
    title: "Mike Fiddler Training & Coaching",
    description: "Win more listings without paying for leads.",
    url: "https://mikefiddler.com",
    siteName: "Mike Fiddler Training & Coaching",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
