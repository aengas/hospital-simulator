import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sykehussimulator",
  description: "Simulerer hva som skjer på et sykehus for å teste EPJ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}