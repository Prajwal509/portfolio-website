import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const title = "Prajwal Patil | Software & AI Engineer";
const description =
  "Software & AI Engineer with 3.5+ years building reliable backends, cloud platforms, and LLM-powered tools.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#edf2fc" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
