import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import localFont from "next/font/local";
import "../globals.css";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteFooter from "@/components/SiteFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Script from "next/script";

const titan = localFont({
  src: [
    {
      path: "../../../public/fonts/Titan_One/TitanOne-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-titan",
  display: "swap",
});
const gotham = localFont({
  src: [
    {
      path: "../../../public/fonts/Gotham/GothamBook.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Gotham/GothamMedium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Gotham/GothamBold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gotham",
  display: "swap",
});

const brush = localFont({
  src: "../../../public/fonts/Knewave/Knewave-Regular.ttf",
  weight: "400",
  // Knewave runs larger than the fonts next to it at the same size.
  declarations: [{ prop: "size-adjust", value: "86%" }],
  adjustFontFallback: false,
  variable: "--font-brush",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Café Dos Tazas",
  description: "Dos Tazas Coffee Shop",
  metadataBase: new URL("https://www.cafedostazas.com"),
  icons: "/favicon.svg",
  alternates: {
    // We remove the global canonical and languages so that
    // dynamic pages don't all say they are '/' in other languages.
  },
  openGraph: {
    type: "website",
    siteName: "Café Dos Tazas",
    images: [
      {
        url: "/og-logo.svg",
        width: 1200,
        height: 630,
        alt: "Café Dos Tazas",
      },
    ],
  },
  facebook: {
    appId: "1306645701665827",
  },
};

// Edits in the Studio reach every page within five minutes.
export const revalidate = 300;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body
        className={`${titan.variable} ${gotham.variable} ${brush.variable} font-gotham antialiased`}
      >
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <Analytics />
        <SpeedInsights />
        <LanguageProvider>
          <CartProvider>
            <main>{children}</main>
            <FloatingWhatsApp />
            <SiteFooter />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
