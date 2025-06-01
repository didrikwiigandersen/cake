import type { Metadata } from "next";

// Importing fonts from fonts.ts
import { rubik } from '@/lib/fonts';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';

// import styling at top-level layout.tsx
import "./globals.css"; 

// Importing components
import LoggedOutNav from "@/components/ui/navigation/loggedOutNav";
import LoggedINNav from "@/components/ui/navigation/loggedInNav";

// Defining the metadata
export const metadata: Metadata = {
  title: "Cake",
  description: "Social experinces driven by your network",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} ${rubik.variable} antialiased`}
      >
        <LoggedOutNav />
        {children}
      </body>
    </html>
  );
}
