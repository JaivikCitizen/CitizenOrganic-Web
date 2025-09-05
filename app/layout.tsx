import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "./providers";

import { Toaster } from "react-hot-toast";
import { fontSans } from "@/config/fonts";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import { CartProvider } from "@/context/CartContext";
import Ribbion from "@/components/ui/ribbion";
import NextAuthSessionProvider from "@/context/SessionProvider";

export const metadata: Metadata = {
  title: {
    default: "Citizen Jaivik | Organic & Natural Farming",
    template: `%s | Citizen Jaivik`,
  },
  description:
    "Citizen Jaivik promotes sustainable, organic farming and provides farm-fresh, chemical-free local produce directly from farmers in Bihar and across India.",
  keywords: [
    "Citizen Jaivik",
    "organic farming",
    "natural farming",
    "sustainable agriculture",
    "farm fresh produce",
    "organic vegetables",
    "organic fruits",
    "chemical free food",
    "local farmers Bihar",
    "buy organic online",
  ],
  authors: [{ name: "Citizen Jaivik Team", url: "https://citizenjaivik.com" }],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Citizen Jaivik | Organic & Natural Farming in Bihar",
    description:
      "Promoting sustainable agriculture and providing natural produce. Buy farm-fresh organic products online at Citizen Jaivik.",
    url: "https://citizenjaivik.com",
    siteName: "Citizen Jaivik",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Citizen Jaivik Organic Farming",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Citizen Jaivik | Organic & Natural Farming",
    description:
      "Buy farm-fresh, organic produce and support sustainable farming with Citizen Jaivik.",
    creator: "@citizenjaivik",
    images: ["/logo.png"],
  },
  metadataBase: new URL("https://citizenjaivik.com"),
  alternates: { canonical: "https://citizenjaivik.com" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://citizenjaivik.com" />
        <meta
          name="google-site-verification"
          content="ooPkz8BNcjqypJGXEripA1LxIhidrm-AMgMcqEhPkhY"
        />
      </head>
      <body
        className={clsx(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        <NextAuthSessionProvider>
          <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
            <CartProvider>
              <div className="relative flex-col h-screen">
                <Navbar />
                <Ribbion />
                <main>{children}</main>
                <Footer />
              </div>
            </CartProvider>
          </Providers>
          <Analytics />

          {/* Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { background: "#363636", color: "#fff" },
              success: {
                duration: 3000,
                style: { background: "#10b981", color: "#fff" },
              },
              error: {
                duration: 4000,
                style: { background: "#ef4444", color: "#fff" },
              },
            }}
          />
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
