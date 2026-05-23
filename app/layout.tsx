import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import BackToTop from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: {
    default: "Bright Path Consultancy | Engineering & MBBS Admission Guidance - Pune",
    template: "%s | Bright Path Consultancy",
  },
  description:
    "Bright Path Consultancy provides expert admission guidance for Engineering, MBBS, MBA, and Diploma courses. Personalized counseling for NEET, JEE, MHT-CET. Serving students all over Pune.",
  keywords: [
    "engineering admission pune",
    "MBBS admission guidance",
    "NEET counseling pune",
    "JEE guidance pune",
    "MHT-CET counseling",
    "career counseling pune",
    "college admission help",
    "bright path consultancy",
  ],
  authors: [{ name: "Bright Path Consultancy" }],
  creator: "Bright Path Consultancy",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://brightpathconsultancy.com",
    siteName: "Bright Path Consultancy",
    title: "Bright Path Consultancy | Engineering & MBBS Admission Guidance",
    description:
      "Expert admission guidance for Engineering, MBBS, MBA courses. Personalized counseling all over Pune.",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Bright Path Consultancy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bright Path Consultancy",
    description: "Expert admission guidance for Engineering & MBBS courses. All over Pune.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
    shortcut: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main className="page-wrapper">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
