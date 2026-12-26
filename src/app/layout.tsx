import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forklift Parts Supply | Fuel Pumps",
  description: "Reliable forklift fuel pumps and supply pumps for Toyota, Mitsubishi, Komatsu, Nissan and TCM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
