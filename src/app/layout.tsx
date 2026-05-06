import type { Metadata } from "next";
import { bentonSansPro } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: " Lesotho Goldtier Onboarding",
  description: " Lesotho Goldtier Onboarding Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bentonSansPro.variable}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
