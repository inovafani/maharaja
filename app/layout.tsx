import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/motion";

export const metadata: Metadata = {
  title: "Maharaja",
  description:
    "Invest in Maharaja Eco Dive Lodge, a private-island eco-resort in Raja Ampat, the most biodiverse reef system on Earth.",
  openGraph: { title: "Maharaja" },
  twitter: { title: "Maharaja" },
  icons: {
    icon: "https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/68b7dedd84d39c8594c2e97d_bfufavicon.svg",
    apple:
      "https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/68a1b6241a82e0deeae4cfae_webclip.png",
  },
  alternates: { canonical: "https://www.bfunded.io/maharaja" },
};

// Same Google Fonts the Webflow page loads through WebFont.js
const FONTS =
  "https://fonts.googleapis.com/css?family=Cabin:300,400,500,600,700|Instrument+Serif:300,400,500,600,700|Inter:300,400,500,600,700|Manrope:300,400,500,600,700|Noto+Sans:300,400,500,600,700|Playfair:300,400,500,600,700|Spline+Sans:300,400,500,600,700&display=swap";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="w-mod-js">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body className="body-2">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
