import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aethel HMS – Register your Hospital / Clinic",
  description: "AetheloS facility onboarding for hospitals and clinics in Maharashtra.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
