import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether Intelligence | AI Interview Prep",
  description: "Gemini-powered company-specific interview preparation platform."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
