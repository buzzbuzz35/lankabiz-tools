import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LankaBiz Tools — Free Tools for Sri Lankan Businesses",
  description: "Free invoice, quotation, profit calculator and WhatsApp tools for Sri Lankan small businesses.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="si">
      <body className="antialiased">{children}</body>
    </html>
  );
}
