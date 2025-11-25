import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Data Portfolio | Data Engineer & Analyst",
  description: "Professional portfolio showcasing data engineering and analytics projects",
  keywords: ["Data Engineering", "Data Analytics", "Python", "SQL", "ETL", "Data Visualization"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
