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
  title: `${EVENT_META.title} | ${EVENT_META.institution}`,
  description: `${EVENT_META.title} — National-Level Data Science Convergence presented by ${EVENT_META.presentedBy} at ${EVENT_META.institution}.`,
  keywords: [
    "EDATUM 2K27",
    "STRIDES",
    "Pragati University",
    "Data Science",
    "PATHUB",
    "Hackathon",
    "AI",
    "Machine Learning",
    "National Level Event",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} dark scroll-smooth`}>
      <body className="bg-background text-white font-sans antialiased selection:bg-accent selection:text-black min-h-screen flex flex-col justify-between">
        <CursorBlob />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
