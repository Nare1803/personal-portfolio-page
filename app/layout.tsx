import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Profile Page",
  description: "Intern profile static page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden w-full">
        {children}
      </body>
    </html>
  );
}