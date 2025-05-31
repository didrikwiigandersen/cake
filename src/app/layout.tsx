import type { Metadata } from "next";

// Importing fonts from fonts.ts
import { geistSans, geistMono, rubik } from '@/app/ui/fonts';

// import styling at top-level layout.tsx
import "./globals.css"; 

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
        className={`${geistSans.variable} ${geistMono.variable} ${rubik.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
