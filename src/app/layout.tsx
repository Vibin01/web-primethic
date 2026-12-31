import type { Metadata, Viewport } from "next";
import "./globals.css"; // cache bust
import "./home/alignment-theme.css";
import { Header } from "../components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";
import { Toaster } from "sonner";
import { Exo_2 } from "next/font/google";
import { IBM_Plex_Sans } from "next/font/google";

export const viewport: Viewport = {
  themeColor: "#0668E1",
};


const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-exo2",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ibm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.BASE_URl || "https://primethic.com"),
  title: "PRIMETHIC — Alignment Intelligence | From Aspiration to Achievement",
  description:
    "PRIMETHIC builds Alignment Intelligence systems where coherence, coordination, and continuity hold under real-world change.",
  icons: {
    icon: "/favicon.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${exo2.variable} ${ibmPlexSans.variable} font-sans`}>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5DBXV73F');
          `}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body className="bg-white relative">
        <Toaster
          position="top-right"
          richColors
          closeButton
          expand={false}
        />
        {/* GTM NoScript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5DBXV73F"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End GTM NoScript */}
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
