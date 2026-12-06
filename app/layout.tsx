import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greedy Adventures | Find your kind of adventure",
  description:
    "Explore tandem skydiving in Pattaya and Mount Abu. Ask the Greedy Adventures guide about packages, locations and booking requests."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
