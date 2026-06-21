import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "ENTER ICT Solutions & Agricultural Trading PLC",
  description:
    "Integrated ICT Solutions, AI Systems, Agricultural Trade, and Digital Traceability Platform in Ethiopia.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">

        {/* GLOBAL NAVBAR (ALL PAGES) */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="flex-1 pt-20">
          {children}
        </main>

        {/* GLOBAL FOOTER (ALL PAGES) */}
        <Footer />

      </body>
    </html>
  );
}