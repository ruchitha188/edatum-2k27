import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorBlob from "@/components/ui/CursorBlob";
import { EVENT_META } from "@/data/eventData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://edatum2k27.pragati.ac.in";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${EVENT_META.title} | ${EVENT_META.institution} (${EVENT_META.accreditation})`,
    template: `%s | ${EVENT_META.title}`,
  },
  description: `${EVENT_META.title} — National-Level Data Science Event presented by ${EVENT_META.presentedBy} & ${EVENT_META.partner} at ${EVENT_META.institution}. ${EVENT_META.motto}. Mode: ${EVENT_META.mode}.`,
  keywords: [
    "EDATUM 2K27",
    "STRIDES",
    "Pragati University",
    "PATHUB",
    "Society for Data Science",
    "SDS",
    "Data Vista",
    "Data Glimpse",
    "Data Nexus",
    "Data Science National Event",
    "Online Hackathon",
    "Data Visualization",
    "Project Expo",
  ],
  authors: [{ name: "Department of CSE (Data Science), Pragati University" }],
  creator: "PATHUB – Pragati Advanced Technology Hub",
  publisher: "Pragati University",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: `${EVENT_META.title} | ${EVENT_META.institution}`,
    description: `${EVENT_META.title} — National-Level Data Science Event presented by ${EVENT_META.presentedBy} & ${EVENT_META.partner}. EXPLORE · ANALYZE · INNOVATE.`,
    siteName: "EDATUM 2K27 – STRIDES",
    images: [
      {
        url: "/assets/edatum-2k27-poster.jpg",
        width: 1200,
        height: 630,
        alt: "EDATUM 2K27 – STRIDES Official Poster",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_META.title} | ${EVENT_META.institution}`,
    description: `${EVENT_META.title} — ${EVENT_META.motto}. Hosted by ${EVENT_META.department}, ${EVENT_META.institution}.`,
    images: ["/assets/edatum-2k27-poster.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-white text-navy font-sans antialiased selection:bg-yellow selection:text-navy min-h-screen flex flex-col justify-between">
        <CursorBlob />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
