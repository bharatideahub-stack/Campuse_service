import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CampusServe – Hyperlocal Student Services",
  description: "The fastest way to get things done on campus. Food, rides, notes, printing and more — all by fellow students.",
  keywords: ["campus", "student services", "college", "food delivery", "rides"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "hsl(224 71% 6%)",
              border: "1px solid hsl(216 34% 17%)",
              color: "hsl(213 31% 91%)",
            },
          }}
        />
      </body>
    </html>
  );
}
