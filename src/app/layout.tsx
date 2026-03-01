import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "War Plane Radar Dashboard",
  description: "Modern dark radar dashboard for monitoring war planes"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-slate-100">
        {children}
      </body>
    </html>
  );
}

