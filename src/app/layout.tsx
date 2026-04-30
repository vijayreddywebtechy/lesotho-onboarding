import type { Metadata } from "next";
import { bentonSansPro } from "@/lib/fonts";
import { MainLayout } from "@/components/layout/main-layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "SBO BCB Onboarding",
  description: "Standard Bank Online Business Current Banking Onboarding",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bentonSansPro.variable}>
      <body className="font-sans">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
