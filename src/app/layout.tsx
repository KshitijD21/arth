import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arth Compliance Solutions | Expert Compliance Consulting Services",
  description:
    "Leading compliance consulting firm offering regulatory expertise, risk assessment, audit services, and strategic advisory. Transform compliance challenges into business opportunities.",
  keywords:
    "compliance consulting, regulatory compliance, risk management, compliance solutions, audit services, compliance framework, regulatory advisory, business compliance",
  authors: [{ name: "Arth Compliance Solutions" }],
  openGraph: {
    title: "Arth Compliance Solutions | Expert Compliance Consulting",
    description:
      "Professional compliance consulting services for modern businesses. Regulatory excellence delivered by industry experts.",
    type: "website",
    locale: "en_IN",
    siteName: "Arth Compliance Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arth Compliance Solutions | Compliance Consulting",
    description:
      "Transform regulatory challenges into strategic advantages with expert compliance solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
