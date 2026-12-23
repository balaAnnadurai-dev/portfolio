import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Balasubramaniyan A | Frontend Developer",
  description: "React.js and Next.js developer with 5+ years of experience.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
