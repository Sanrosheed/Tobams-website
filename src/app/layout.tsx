import type { Metadata } from "next";
import "./globals.css";
import { Nunito_Sans } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tobams Group Website",
  description: "A landing page website for Tobams group",
  icons: {
    icon: "/tobams-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body>
        <Navbar />
        <main className="">{children}</main>
      </body>
    </html>
  );
}
