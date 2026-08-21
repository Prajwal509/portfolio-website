import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prajwal Patil | Software & AI Engineer",
  description:
    "Software & AI Engineer building production-grade backends and agentic AI systems.",
  openGraph: {
    title: "Prajwal Patil | Software & AI Engineer",
    description:
      "Software & AI Engineer building production-grade backends and agentic AI systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950">{children}</body>
    </html>
  );
}
