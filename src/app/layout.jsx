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

export const metadata = {
  title: `${EVENT_META.title} | ${EVENT_META.institution} (${EVENT_META.accreditation})`,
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
  ],
  icons: {
    icon: "/favicon.ico",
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
