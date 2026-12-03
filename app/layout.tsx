import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ADSENSE_PUB_ID, POST_AUTHOR, SITE_URL } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Zuno Clothing",
    default: "Zuno Clothing - Anime Fashion Guide",
  },
  description:
    "Anime streetwear guides, honest anime clothing store reviews, outfit ideas and care tips to help you dress better and shop smarter.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "anime streetwear",
    "anime clothes",
    "anime fashion",
    "anime gym wear",
    "anime stores",
    "style guides",
    "fabric care",
  ],
  other: { "google-adsense-account": ADSENSE_PUB_ID },
  authors: [{ name: POST_AUTHOR }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Zuno Clothing",
    title: "Zuno Clothing - Anime Fashion Guide",
    description:
      "Anime streetwear guides, honest anime clothing store reviews, outfit ideas and care tips to help you dress better and shop smarter.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zuno Clothing - Anime Fashion Guide",
    description:
      "Anime streetwear guides, honest anime clothing store reviews, outfit ideas and care tips to help you dress better and shop smarter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
  wait_for_update: 500
});
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
try {
  var saved = localStorage.getItem('zuno-consent-v1');
  if (saved) {
    var c = JSON.parse(saved);
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.advertising ? 'granted' : 'denied',
      ad_user_data: c.advertising ? 'granted' : 'denied',
      ad_personalization: c.advertising ? 'granted' : 'denied'
    });
  }
} catch (e) {}`,
          }}
        />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUB_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
