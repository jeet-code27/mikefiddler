import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { Header } from "@/components/site";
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
  metadataBase: new URL("https://www.mikefiddler.com"),
  title: "Real Estate Coach for Agents | Mike Fiddler, Connecticut",
  description:
    "Coaching that helps real estate agents win more listings without buying leads. Free Friday call, Experience the Difference training, group and one-on-one coaching with Mike Fiddler.",
  openGraph: {
    title: "Mike Fiddler Training & Coaching",
    description: "Win more listings without paying for leads.",
    siteName: "Mike Fiddler Training & Coaching",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  // Renders <meta name="apple-mobile-web-app-title" content="Mike Fiddler" />. The icons themselves come from
  // the favicon.ico, icon0.svg, icon1.png, apple-icon.png and manifest.json files in this folder.
  appleWebApp: { title: "Mike Fiddler" },
  // ChatGPT business profile verification. Each code renders its own
  // <meta name="business-profile-verification" content="..." /> tag; keep old codes so earlier verifications stay valid.
  other: {
    "business-profile-verification": ["emul8X16lCF_r0Ei49VVeCVh6TIxz42fHvzeCxe27GY", "10SJaWA3bE8-6Wb0laWG-0V7uYaZml5NIIPQO_UHbU0"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior lets Next.js switch smooth scrolling off during page changes, so links open at the top.
    <html lang="en" data-scroll-behavior="smooth" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>
          {/* The header lives here, outside each page, on purpose: it is position:fixed, and Next.js skips its
              scroll-to-top when a page's first box is already on screen. Inside a page it made links open mid-page. */}
          {/* data-site-chrome: the admin layout hides this, since the panel has its own navigation. */}
          <div data-site-chrome className="contents">
            <Header />
          </div>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
