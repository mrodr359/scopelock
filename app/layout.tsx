import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScopeLock",
  description: "The Proposal → Project bridge that ends scope creep forever.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
