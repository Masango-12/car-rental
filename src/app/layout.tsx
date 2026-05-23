import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LiveChat from "@/components/common/LiveChat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AUTOHub - Car Rental & Sales Management System",
  description: "Find Your Perfect Ride Anytime, Anywhere. Rent or buy vehicles easily with secure booking and affordable prices.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <LiveChat />
      </body>
    </html>
  );
}
